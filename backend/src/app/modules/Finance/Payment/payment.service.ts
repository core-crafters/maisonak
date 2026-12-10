import AppError from "../../../error/AppError";
import { SERVICE_STATUS } from "../../Service/service.constant";
import Service from "../../Service/service.model";
import mollieClient from "./mollie.util";
import { IPaymentCreatePayload } from "./payment.interface";
import { PaymentMethod } from '@mollie/api-client';
import httpStatus from "http-status";

import config from "../../../config";
import { User } from "../../user/user.models";
import { OrganizationPayment, Payment } from "./payment.model";
import QueryBuilder from "../../../builder/QueryBuilder";
import { PAYMENT_TYPE } from "./payment.constant";

const createPaymentLink = async (serviceId: string) => {
    const serviceData = await Service.findById(serviceId);
    if (!serviceData) {
        throw new AppError(httpStatus.NOT_FOUND, 'Service not found');
    }
    if (serviceData.status === SERVICE_STATUS.PAYMENT) {
        throw new AppError(httpStatus.BAD_REQUEST, 'Service already paid');
    }
    if (serviceData.isMultiBooking === false && serviceData.status !== SERVICE_STATUS.TO_CONFIRM) {
        throw new AppError(httpStatus.BAD_REQUEST, 'Service not confirmed');
    }
    if (serviceData.totalGuards !== serviceData.guardId.length) {
        throw new AppError(httpStatus.BAD_REQUEST, 'All guards have not joined the service yet');
    }
    const amount = serviceData.netFare;
    const payment = await mollieClient.payments.create({
        amount: { value: amount.toFixed(2), currency: 'EUR' },
        description: "this is test payment",
        redirectUrl: `${config.mollie.PAYMENT_BASE_URL}/payment/confirmation`,
        webhookUrl: `${config.mollie.PAYMENT_BASE_URL}/payment/webhook`,
        method: 'ideal' as PaymentMethod
    });
    serviceData.paymentId = payment.id;
    await serviceData.save();

    const checkPayment = await Payment.findOne({ serviceId: serviceId, paymentType: PAYMENT_TYPE.SERVICE_PAYMENT });

    if (checkPayment) {
        console.log("checkPayment found, updating paymentId");
        checkPayment.paymentId = payment.id;
        await checkPayment.save();
    } else {
        const paymentData = {
            userId: serviceData.clientId,
            serviceId: serviceId,
            amount: amount.toFixed(2),
            paymentId: payment.id,
        }
        await Payment.create(paymentData);
    }

    return {
        paymentId: payment.id,
        paymentUrl: payment.getCheckoutUrl(),
    };
};
const paymentForOrganization = async (clientId: string) => {
    const amount = 5
    const payment = await mollieClient.payments.create({
        amount: { value: amount.toFixed(2), currency: 'EUR' },
        description: "this is test payment",
        redirectUrl: `${config.mollie.PAYMENT_BASE_URL}/payment/confirmation`,
        webhookUrl: `${config.mollie.PAYMENT_BASE_URL}/organization-payment/webhook`,
        method: 'ideal' as PaymentMethod
    });
    const organizationPayment = await OrganizationPayment.findOne({ userId: clientId });
    if (organizationPayment && organizationPayment.status === 'paid') {
        throw new AppError(httpStatus.BAD_REQUEST, 'Already paid');
    } else if (organizationPayment?.status === 'pending') {
        organizationPayment.paymentId = payment.id;
        await organizationPayment.save();
    } else {
        const paymentData = {
            userId: clientId,
            amount: amount.toFixed(2),
            paymentId: payment.id,
        }
        await OrganizationPayment.create(paymentData);
    }

    return {
        paymentId: payment.id,
        paymentUrl: payment.getCheckoutUrl(),
    };
};
const webhookForConfirmation = async (paymentId: string): Promise<any> => {
    try {
        // 1️⃣ Get the payment from Mollie
        const payment: any = await mollieClient.payments.get(paymentId);
        console.log('Mollie payment status:', paymentId, payment.status);

        // 2️⃣ Check if the payment is paid
        if (payment.status !== 'paid') {
            throw new AppError(httpStatus.BAD_REQUEST, 'Payment not completed');
        }


        const UpdatePaymentModelData = await Payment.findOneAndUpdate(
            { paymentId },
            { $set: { status: 'paid' } },
            { new: true }
        );
        if (!UpdatePaymentModelData) {
            throw new AppError(httpStatus.NOT_FOUND, 'Payment record not found in DB');
        }

        // 3️⃣ Update the service/payment record in DB
        const updatePayment = await Service.findOneAndUpdate(
            { _id: UpdatePaymentModelData.serviceId },
            { $set: { paymentStatus: 'paid', status: SERVICE_STATUS.PAYMENT, paymentId: UpdatePaymentModelData.paymentId } },
            { new: true }
        );

        if (!updatePayment || !UpdatePaymentModelData) {
            throw new AppError(httpStatus.NOT_FOUND, 'Payment record not found in DB');
        }

        // // 4️⃣ Prepare clean JSON response
        // const paymentData: PaymentData = {
        //     id: payment.id,
        //     amount: payment.amount.value,
        //     currency: payment.amount.currency,
        //     status: payment.status,
        //     method: payment.method,
        //     paidAt: payment.paidAt ?? null,
        //     consumerName: payment.details?.consumerName,
        //     consumerAccount: payment.details?.consumerAccount,
        //     consumerBic: payment.details?.consumerBic,
        //     description: payment.description,
        //     redirectUrl: payment.redirectUrl,
        // };

        // 5️⃣ Return the structured payment data
        return updatePayment;

    } catch (error: any) {
        console.error('Webhook payment confirmation error:', error);
        throw error instanceof AppError
            ? error
            : new AppError(httpStatus.INTERNAL_SERVER_ERROR, 'Something went wrong during payment confirmation');
    }
}
const webhookForOrganizationConfirmation = async (paymentId: string): Promise<any> => {
    try {
        // 1️⃣ Get the payment from Mollie
        const payment: any = await mollieClient.payments.get(paymentId);
        console.log('Mollie payment status:', paymentId, payment.status);

        // 2️⃣ Check if the payment is paid
        if (payment.status !== 'paid') {
            throw new AppError(httpStatus.BAD_REQUEST, 'Payment not completed');
        }


        const UpdatePaymentModelData = await OrganizationPayment.findOneAndUpdate(
            { paymentId },
            { $set: { status: 'paid' } },
            { new: true }
        );

        if (!UpdatePaymentModelData) {
            throw new AppError(httpStatus.NOT_FOUND, 'Payment record not found in DB');
        }
        await User.findOneAndUpdate(
            { _id: UpdatePaymentModelData.userId },
            { $set: { isVerifiedOrganization: true } },
            { new: true }
        );
        return null

    } catch (error: any) {
        console.error('Webhook payment confirmation error:', error);
        throw error instanceof AppError
            ? error
            : new AppError(httpStatus.INTERNAL_SERVER_ERROR, 'Something went wrong during payment confirmation');
    }
}


const createMollieOnboardingLink = async (guardId: string) => {
    console.log('guardId=============', guardId);
    const mollieAny = mollieClient as any;
    // 1. Create connected account
    const account = await mollieAny.accounts.create({
        name: `Guard-${guardId}`,
    });

    // 2. Save Mollie account ID
    //   await Guard.findByIdAndUpdate(guardId, {
    //     mollieAccountId: account.id,
    //   });

    // 3. Create onboarding link
    const onboarding = await mollieAny.accounts.createOnboardingLink(
        account.id,
        {
            refreshUrl: 'https://yourapp.com/onboarding/refresh',
            returnUrl: 'https://yourapp.com/onboarding/success',
        }
    );

    return {
        onboardingUrl: onboarding.url,
        mollieAccountId: account.id,
    };
};


const adminGetOrganizationPaymentData = async (query: Record<string, unknown>) => {
    const queryBuilder = new QueryBuilder(
        OrganizationPayment.find({ status: 'paid' }).populate('userId', 'fullName email profileImage'),
        query
    )
        .search(["fullName", "email"])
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

const clientSpendingHistory = async (clientId: string, query: Record<string, any>) => {

    const queryBuilder = new QueryBuilder(
        Payment.find({ userId: clientId, paymentType: PAYMENT_TYPE.SERVICE_PAYMENT, status: 'paid' }),
        query
    )
        .search(["fullName", "email"])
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
const guardEarningHistory = async (guardId: string, query: Record<string, any>) => {

    const queryBuilder = new QueryBuilder(
        Payment.find({ userId: guardId, paymentType: PAYMENT_TYPE.GUARD_EARNING, status: 'paid' }),
        query
    )
        .search(["fullName", "email"])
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

const adminEarningHistory = async (query: Record<string, string>) => {
  const search = query.searchTerm || "";
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;
  const skip = (page - 1) * limit;

  const pipeline: any[] = [
    { $match: { status: { $in: ["complete", "cancel"] } } },
    { $lookup: { from: "users", localField: "clientId", foreignField: "_id", as: "client" } },
    { $unwind: "$client" }
  ];

  if (search) {
    pipeline.push({
      $match: {
        $or: [
          { "client.fullName": { $regex: search, $options: "i" } },
          { "client.email": { $regex: search, $options: "i" } }
        ]
      }
    });
  }

  // Calculate commission and admin earning dynamically
  pipeline.push({
    $addFields: {
      commission: { $subtract: ["$netFare", "$fare"] },
      adminEarning: {
        $cond: [
          { $eq: ["$status", "complete"] },
          { $subtract: ["$netFare", "$fare"] },
          {
            $multiply: [
              { $subtract: ["$netFare", "$fare"] },
              { $divide: [{ $subtract: [100, { $ifNull: ["$refundPercentage", 0] }] }, 100] }
            ]
          }
        ]
      }
    }
  });

  // Count total before pagination
  const countPipeline = [...pipeline, { $count: "total" }];
  const countResult = await Service.aggregate(countPipeline);
  const total = countResult[0]?.total || 0;

  // Total admin earning across all matched services
  const totalEarningPipeline = [...pipeline, { $group: { _id: null, totalAdminEarning: { $sum: "$adminEarning" } } }];
  const totalEarningResult = await Service.aggregate(totalEarningPipeline);
  const totalAdminEarning = totalEarningResult[0]?.totalAdminEarning || 0;

  // Pagination
  pipeline.push(
    { $sort: { createdAt: -1 } },
    { $skip: skip },
    { $limit: limit },
    {
      $project: {
        customServiceId: 1,
        status: 1,
        adminEarning: 1,
        createdAt: 1,
        fullName: "$client.fullName",
        email: "$client.email",
        paymentId: 1
      }
    }
  );

  const data = await Service.aggregate(pipeline);

  return {
    meta: {
      page,
      limit,
      total,
      totalPage: Math.ceil(total / limit)
    },
    totalAdminEarning,
    data
  };
};
const paymentService = {
    createPaymentLink,
    paymentForOrganization,
    clientSpendingHistory,
    webhookForConfirmation,
    webhookForOrganizationConfirmation,
    createMollieOnboardingLink,
    adminGetOrganizationPaymentData,
    guardEarningHistory,
    adminEarningHistory
};
export default paymentService;