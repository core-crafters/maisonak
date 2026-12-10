
import { IAppRating, IRating, RatingBreakdown } from "./rating.interface";
import httpStatus from "http-status";
import { IJwtPayload } from "../auth/auth.interface";
import Rating, { AppRating } from "./rating.model";
import mongoose, { PipelineStage, Types } from "mongoose";
import AppError from "../../error/AppError";


import QueryBuilder from "../../builder/QueryBuilder";
import { USER_ROLE } from "../user/user.constants";
import { User } from "../user/user.models";
import { clientCreateRating } from "./rating.utils";
import Service from "../Service/service.model";
import { maskObjectionableContent } from "../../utils/contentFilter";

// const createRating = async (userData: IJwtPayload, payload: IRating) => {

//   const { serviceId } = payload
//   const hasRating = await Rating.findOne({
//     rater: userData.userId,
//     ratee: payload.ratee,
//     serviceId
//   })
//   if (hasRating) {
//     throw new AppError(httpStatus.BAD_REQUEST, 'You have already given rating')
//   }
//   const session = await mongoose.startSession();

//   try {
//     session.startTransaction();

//     // 1. Create rating
//     const rating = await Rating.create(
//       [
//         {
//           ...payload,
//           rater: userData.userId,
//           RaterRole: userData.role,
//         },
//       ],
//       { session }
//     );

//     const newRatingValue = payload.rating;

//     // 2. Get current ratee rating data
//     const rateeUser = await User.findById(payload.ratee)
//       .select('totalRating averageRating')
//       .session(session);

//     if (!rateeUser) {
//       throw new AppError(httpStatus.NOT_FOUND, 'Ratee user not found');
//     }

//     const oldTotal = rateeUser.totalRating || 0;
//     const oldAverage = rateeUser.averageRating || 0;

//     const updatedTotal = oldTotal + 1;
//     const updatedAverage =
//       ((oldTotal * oldAverage) + newRatingValue) / updatedTotal;

//     // 3. Update ratee user
//     await User.findByIdAndUpdate(
//       payload.ratee,
//       {
//         totalRating: updatedTotal,
//         averageRating: Number(updatedAverage.toFixed(2)),
//       },
//       { session }
//     );

//     await session.commitTransaction();
//     session.endSession();

//     return rating[0];
//   } catch (error: any) {
//     await session.abortTransaction();
//     session.endSession();

//     if (error.code === 11000) {
//       throw new AppError(
//         httpStatus.BAD_REQUEST,
//         'You have already rated this service for this user.'
//       );
//     }

//     throw error;
//   }
// };
const createRating = async (userData: IJwtPayload, payload:Pick<IRating, 'serviceId' | 'rating' | 'comment'>) => {
  const { serviceId } = payload;
  const getServiceDetails= await Service.findById(serviceId).lean();
  if(!getServiceDetails){
    throw new AppError(httpStatus.NOT_FOUND,'Service not found')
  }
  const isGuard = getServiceDetails.guardId?.some(
  (id: any) => id.toString() === userData.userId.toString()
);

const isClient =
  getServiceDetails.clientId?.toString() === userData.userId.toString();

if (!isGuard && !isClient) {
  throw new AppError(httpStatus.FORBIDDEN,"You are not authorized to access this service");
}
  const raterId= userData.userId;
  const rateeIds= userData.role === USER_ROLE.CLIENT ? getServiceDetails.guardId : [getServiceDetails.clientId];
  const raterRole= userData.role;
  const rateeRole= userData.role === USER_ROLE.CLIENT ? USER_ROLE.GUARD : USER_ROLE.CLIENT;
  const rating = payload.rating;
  const comment = maskObjectionableContent(payload.comment || '');
 

  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    // 1️⃣ Check duplicate
    const existingRating = await Rating.findOne({
      rater: raterId,
      serviceId,
      ratee: { $in: rateeIds },
    }).session(session);

    if (existingRating) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        'You have already rated'
      );
    }

    // 2️⃣ Prepare rating docs
    const ratingDocs = rateeIds.map(rateeId => ({
      rater: raterId,
      ratee: rateeId,
      serviceId,
      rating,
      comment,
      raterRole,
      rateeRole
    }));

    // 3️⃣ Create ratings
    const createdRatings = await Rating.create(ratingDocs, {
      session,
      ordered: true,
    });

    // 4️⃣ Update users rating stats
    for (const rateeId of rateeIds) {
      const rateeUser = await User.findById(rateeId)
        .select('totalRating averageRating')
        .session(session);

      if (!rateeUser) {
        throw new AppError(httpStatus.NOT_FOUND, 'Ratee user not found');
      }

      const oldTotal = rateeUser.totalRating || 0;
      const oldAverage = rateeUser.averageRating || 0;

      const updatedTotal = oldTotal + 1;
      const updatedAverage =
        ((oldTotal * oldAverage) + rating) / updatedTotal;

      await User.findByIdAndUpdate(
        rateeId,
        {
          totalRating: updatedTotal,
          averageRating: Number(updatedAverage.toFixed(2)),
        },
        { session }
      );
    }

    await session.commitTransaction();
    session.endSession();

    return createdRatings;
  } catch (error: any) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};


const createAppRating = async (
  raterId: string,
  payload: Pick<IAppRating, 'rating' | 'comment'>
) => {
  if (!mongoose.Types.ObjectId.isValid(raterId)) {
    throw new AppError(httpStatus.BAD_REQUEST, 'Invalid rater id');
  }

  if (payload.rating < 1 || payload.rating > 5) {
    throw new AppError(httpStatus.BAD_REQUEST, 'Rating must be between 1 and 5');
  }

  const rating = await AppRating.findOneAndUpdate(
    { raterId },
    {
      $set: {
        rating: payload.rating,
        comment: payload.comment || '',
      },
    },
    {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    }
  );

  if (!rating) {
    throw new AppError(httpStatus.BAD_REQUEST, 'Failed to save app rating');
  }

  return rating;
};




const adminGetAllReviews = async (query: Record<string, unknown>) => {
  const reviewQuery = new QueryBuilder(
    Rating.find({ RaterRole: USER_ROLE.GUARD })
      .populate([
        {
          path: 'rater',
          select: 'fullName email profileImage' // rater info
        },
        {
          path: 'ratee',
          select: 'fullName email profileImage badgeId', // ratee info
          populate: {
            path: 'badgeId',
            select: 'name image description'
          }
        },
        {
          path: 'vendorServiceId',
          select: 'serviceTitle coverPhotos categoryId homeRate officeRate villageRate'
        }
      ]),
    query
  )
    .paginate()
    .fields();

  const [reviews, meta] = await Promise.all([
    reviewQuery.modelQuery.lean(),
    reviewQuery.countTotal()
  ]);

  return { reviews, meta };
};


const getAppRating = async (userData: IJwtPayload, query: Record<string, unknown>) => {
  if (userData.role === USER_ROLE.ADMIN || userData.role === USER_ROLE.SUPER_ADMIN) {
    let appRatingQuery = AppRating.find({}).populate({
      path: 'raterId',
      select: 'fullName profileImage email role'
    });

    // Handle search on populated fields
    const searchTerm = query.searchTerm as string | undefined;
    if (searchTerm) {
      // Find matching users first
      const users = await User.find({
        $or: [
          { fullName: { $regex: searchTerm, $options: 'i' } },
          { email: { $regex: searchTerm, $options: 'i' } }
        ]
      }).select('_id');

      const userIds = users.map(u => u._id);

      // If no users matched, return empty
      if (userIds.length === 0) {
        return { appRatings: [], meta: { page: 1, limit: 10, total: 0, totalPage: 0 } };
      }

      // Filter AppRating by matching raterIds
      appRatingQuery = appRatingQuery.find({ raterId: { $in: userIds } });
    }

    // Wrap with QueryBuilder for other query params
    const qb = new QueryBuilder(appRatingQuery, query);
    qb.filter().paginate().fields().sort();

    const [appRatings, meta] = await Promise.all([
      qb.modelQuery.lean(),
      qb.countTotal()
    ]);

    return { appRatings, meta };
  }

  // Normal user: only their own rating
  const appRating = await AppRating.findOne({ raterId: userData.userId }).lean();
  return appRating;
};

// this api for a specific service rating
const receivedOrGaveRating = async (userId: string, serviceId: string, ratingType: string) => {
  if (ratingType === 'received') {
    const rating = await Rating.findOne({ ratee: userId, serviceId: serviceId }).lean();
    return rating;
  } else {
    console.log('gave rating');
    const rating = await Rating.findOne({ rater: userId, serviceId: serviceId }).lean();
    return rating;
  }
}

// users all ratings get for another user
const getUsersRatingById = async (userId: string, query: Record<string, unknown>) => {

  const baseFilter = {
    ratee: userId
  }
  const queryBuilder = new QueryBuilder(
    Rating.find(baseFilter).populate({
      path: "rater",
      select: "fullName profileImage",
    }).populate({
      path: "ratee",
      select: "fullName profileImage",
    }).select("rating comment createdAt rater ratee"),
    query
  )
    .filter()
    .sort()
    .paginate()
    .fields();

  const [result, meta] = await Promise.all([
    queryBuilder.modelQuery,
    queryBuilder.countTotal(),
  ]);

  return {
    meta,
    data: result || []
  };
}

const getUsersRatingOverviewById = async (userId: string) => {
  const result = await Rating.aggregate<{
    breakdown: { rating: number; count: number }[];
    summary: { totalRatings: number; averageRating: number }[];
  }>([
    {
      $match: {
        ratee: new Types.ObjectId(userId),
      },
    },
    {
      $facet: {
        breakdown: [
          {
            $group: {
              _id: '$rating',
              count: { $sum: 1 },
            },
          },
          {
            $project: {
              _id: 0,
              rating: '$_id',
              count: 1,
            },
          },
        ],
        summary: [
          {
            $group: {
              _id: null,
              totalRatings: { $sum: 1 },
              averageRating: { $avg: '$rating' },
            },
          },
          {
            $project: {
              _id: 0,
              totalRatings: 1,
              averageRating: { $round: ['$averageRating', 2] },
            },
          },
        ],
      },
    },
  ]);

  const breakdown: RatingBreakdown = {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
  };

  result[0]?.breakdown.forEach((item) => {
    if (item.rating >= 1 && item.rating <= 5) {
      breakdown[item.rating as keyof RatingBreakdown] = item.count;
    }
  });

  return {
    totalRatings: result[0]?.summary[0]?.totalRatings ?? 0,
    averageRating: result[0]?.summary[0]?.averageRating ?? 0,
    breakdown,
  };
};

const adminGetAllRating = async (query: Record<string, unknown>) => {
  const ratingQuery = new QueryBuilder(
    Rating.find({}).populate([
      {
        path: "ratee",
        select: "fullName profileImage email role",
      },
      {
        path: "rater",
        select: "fullName profileImage email role",
      },
    ]),
    query
  )
    .filter()
    .sort()
    .paginate()
    .fields();

  const [result, meta] = await Promise.all([
    ratingQuery.modelQuery,
    ratingQuery.countTotal(),
  ]);

  return {
    meta,
    data: result || []
  };
}
const RatingService = {
  createRating,
  createAppRating,
  getAppRating,
  adminGetAllReviews,
  receivedOrGaveRating,
  getUsersRatingById,
  getUsersRatingOverviewById,
  adminGetAllRating
}

export default RatingService