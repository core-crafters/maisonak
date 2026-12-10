import mongoose from "mongoose"
import AppError from "../../../error/AppError"
import Wallet from "./wallet.model"
import httpStatus from "http-status"
import Service from "../../Service/service.model"
import { Withdraw } from "./withdraw.model"
import QueryBuilder from "../../../builder/QueryBuilder"
const walletCreate = async (userId: string) => {
    const findWallet = await Wallet.findOne({ userId })
    if (findWallet) {

    }
    const wallet = await Wallet.create({ userId })
    if (!wallet) {
        throw new AppError(httpStatus.BAD_REQUEST, "Wallet not created")
    }
    return wallet
}
const getWalletWithBalance = async (userId: string) => {
    const wallet = await Wallet.findOne({ userId })
    if (!wallet) {
        throw new AppError(httpStatus.NOT_FOUND, "Wallet not found")
    }
    return wallet
};

const getGuardTotalEarnings = async (userId: string) => {
    const earing = await Wallet.findOne({ userId })
    if (!earing) {
        throw new AppError(httpStatus.NOT_FOUND, "Wallet not found")
    }
    if (earing.totalEarnings) {
        return earing.totalEarnings
    }
    return 0
}

const withdraw = async (userId: string, amount: number) => {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const wallet = await Wallet.findOne({ userId }).session(session);

        if (!wallet) {
            throw new AppError(httpStatus.NOT_FOUND, "Wallet not found");
        }

        if (wallet.availableBalance < amount) {
            throw new AppError(httpStatus.BAD_REQUEST, "Insufficient balance");
        }
        if (amount < 100) {
            throw new AppError(httpStatus.BAD_REQUEST, "Minimum withdraw amount is 100");
        }

        const previousBalance = wallet.availableBalance;

        wallet.availableBalance -= amount;
        await wallet.save({ session });

        await Withdraw.create(
            [
                {
                    userId,
                    amount,
                    previousBalance,
                },
            ],
            { session }
        );

        await session.commitTransaction();
        session.endSession();

        return wallet;
    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        throw error;
    }
};

const adminFetchWithdrawalList = async (query: Record<string, string>) => {
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;
  const skip = (page - 1) * limit;

  const search = query.searchTerm || "";

  const matchStage: any = {};

  const pipeline: any[] = [
    {
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "user",
      },
    },
    {
      $unwind: "$user",
    },
  ];

  if (search) {
    pipeline.push({
      $match: {
        $or: [
          { "user.fullName": { $regex: search, $options: "i" } },
          { "user.email": { $regex: search, $options: "i" } },
        ],
      },
    });
  }

  pipeline.push(
    {
      $facet: {
        data: [
          { $sort: { createdAt: -1 } },
          { $skip: skip },
          { $limit: limit },
          {
            $project: {
              amount: 1,
              status: 1,
              previousBalance: 1,
              createdAt: 1,
              user: {
                _id: "$user._id",
                fullName: "$user.fullName",
                email: "$user.email",
                profileImage: "$user.profileImage",
                role: "$user.role",
              },
            },
          },
        ],
        meta: [{ $count: "total" }],
      },
    }
  );

  const result = await Withdraw.aggregate(pipeline);

  const data = result[0]?.data || [];
  const total = result[0]?.meta[0]?.total || 0;

  return {
    meta: {
      page,
      limit,
      total,
      totalPage: Math.ceil(total / limit),
    },
    data,
  };
};
const guardFetchWithdrawalList=async(userId:string,query:Record<string,string>)=>{
    const queryBuilder = new QueryBuilder(
        Withdraw.find({userId}),
        query
    )
        .filter()
        .sort()
        .paginate()
        .fields();

    const modelQuery = queryBuilder.modelQuery.exec();
    const countQuery = queryBuilder.countTotal();

    const [result, meta] = await Promise.all([
        modelQuery,
        countQuery,
    ]);

    return {
        meta,
        data: result ?? [],
    };
}
export const walletService = {
    walletCreate,
    getWalletWithBalance,
    getGuardTotalEarnings,
    withdraw,
    adminFetchWithdrawalList,
    guardFetchWithdrawalList
}