
import AppError from '../../error/AppError';
import Service from '../Service/service.model';
import mongoose, { Types } from 'mongoose';
import httpStatus from 'http-status';
import { SERVICE_STATUS } from '../Service/service.constant';
import { Payment } from '../Finance/Payment/payment.model';
import Wallet from '../Finance/Wallet/wallet.model';
import mollieClient from '../Finance/Payment/mollie.util';
import { PAYMENT_TYPE } from '../Finance/Payment/payment.constant';

const calculateRefund = (
  startTime: Date,
  fare: number
) => {
  const now = new Date();
  const diffMs = startTime.getTime() - now.getTime();
  const diffHours = diffMs / (1000 * 60 * 60);

  let refundPercentage = 0;

  if (diffHours > 24) {
    refundPercentage = 100;
  } else if (diffHours > 12 && diffHours <= 24) {
    refundPercentage = 50;
  } else {
    refundPercentage = 0;
  }

  const refundAmount = (fare * refundPercentage) / 100;

  return {
    refundPercentage,
    refundAmount,
  };
};

// const clientCancelService = async (
//     serviceId: string,
//     userId: string,
//     role: 'client'
// ) => {
//     const service = await Service.findById(serviceId);

//     if (!service) {
//         throw new AppError(httpStatus.NOT_FOUND, 'Service not found');
//     }

//     if (service.clientId.toString() !== userId) {
//         throw new AppError(httpStatus.UNAUTHORIZED, 'You are not authorized to cancel this service');
//     }

//     if (service.status === SERVICE_STATUS.CANCEL) {
//         throw new AppError(httpStatus.BAD_REQUEST, 'Service already cancelled');
//     }

//     const { refundAmount, refundPercentage } = calculateRefund(
//         service.startTime,
//         service.netFare
//     );
//     let fare: number;
//     let netFare: number;
//     if (refundPercentage === 100) {
//         fare = 0;
//         netFare = 0;
//     } else if (refundPercentage === 50) {
//         fare = service.fare / 2;
//         netFare = service.netFare / 2;
//     } else {
//         fare = service.fare;
//         netFare = service.netFare;
//     }




//     const cancellation = await Cancellation.create({
//         serviceId: service._id,
//         userId: new Types.ObjectId(userId),
//         cancelledByRole: role,
//         fare,
//         netFare,
//         refundAmount,
//         refundPercentage,
//         refundStatus: refundAmount > 0 ? 'pending' : 'not_applicable',
//     });

//     service.status = SERVICE_STATUS.CANCEL;
//     await service.save();


//     // guard  get money after cancellation
//     if(refundAmount == 0){
//          // jodi client kono refund na pay tahole guard ke full payment dite hobe, 
//     }else (refundAmount == 50){
//         // jodi client 50% refund pay tahole guard ke 50% payment dite hobe,
//     }

//     return cancellation;
// };
const clientCancelService = async (
  serviceId: string,
  userId: string,
  role: "client"
) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  let refundAmount = 0;
  let paymentId: string | undefined;
  let clientId: any;

  try {
    const service = await Service.findById(serviceId).session(session);

    if (!service) {
      throw new AppError(httpStatus.NOT_FOUND, "Service not found");
    }

    if (service.clientId.toString() !== userId) {
      throw new AppError(
        httpStatus.UNAUTHORIZED,
        "You are not authorized to cancel this service"
      );
    }

    if (service.status === SERVICE_STATUS.CANCEL) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "Service already cancelled"
      );
    }

    // if not paid just cancel
    if (service.paymentStatus !== "paid") {
      service.status = SERVICE_STATUS.CANCEL;
      await service.save({ session });

      await session.commitTransaction();
      session.endSession();
      return null;
    }

    /**
     * =============================
     * Refund Calculation
     * =============================
     */
    const refundData = calculateRefund(service.startTime, service.netFare);
    refundAmount = refundData.refundAmount;
    const refundPercentage = refundData.refundPercentage;

    paymentId = service.paymentId;
    clientId = service.clientId;

    /**
     * =============================
     * Update Service
     * =============================
     */
    service.status = SERVICE_STATUS.CANCEL;
    service.refundAmount = refundAmount;
    service.refundPercentage = refundPercentage;

    await service.save({ session });

    /**
     * =============================
     * Guard Earnings
     * =============================
     */

    const guardPayablePercentage = 100 - refundPercentage;
    const totalGuardAmount = (service.fare * guardPayablePercentage) / 100;

    if (totalGuardAmount > 0 && service.guardId.length > 0) {
      const totalGuards = service.guardId.length;
      const perGuardAmount = totalGuardAmount / totalGuards;

      const paymentPayload = service.guardId.map((guard) => ({
        userId: guard,
        paymentType: "guard_earning",
        amount: perGuardAmount,
        serviceId: service._id,
        status: "paid",
        workDays: service.totalDays,
      }));

      await Payment.create(paymentPayload, { session });

      for (const guard of service.guardId) {
        await Wallet.findOneAndUpdate(
          { userId: guard },
          { $inc: { availableBalance: perGuardAmount ,totalEarnings: perGuardAmount} },
          { upsert: true, new: true, session }
        );
      }
    }

    /**
     * =============================
     * Refund Record
     * =============================
     */

    if (refundAmount > 0) {
      await Payment.create(
        {
          userId: service.clientId,
          serviceId: service._id,
          paymentType: PAYMENT_TYPE.CLIENT_RETURN_AMOUNT,
          amount: refundAmount,
          status: "pending",
        },
        { session }
      );
    }

    await session.commitTransaction();
    session.endSession();

    /**
     * =============================
     * Mollie Refund
     * =============================
     */

    if (refundAmount > 0 && paymentId) {
      const refund = await mollieClient.paymentRefunds.create({
        paymentId: paymentId,
        amount: {
          value: refundAmount.toFixed(2),
          currency: "EUR",
        },
        description: "Service cancellation refund",
      });

      await Payment.findOneAndUpdate(
        { serviceId: serviceId, userId: service.clientId, paymentType: PAYMENT_TYPE.CLIENT_RETURN_AMOUNT },
        {
          status: refund.status,
          refundId: refund.id,
        }
      );
    }

    return null;

  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};

const removeServiceByClient=async(serviceId: string,clientId: string)=>{
    const result=await Service.findOneAndDelete({_id:serviceId,clientId})
    if(!result){
        throw new AppError(httpStatus.NOT_FOUND,"Service not found")
    }
    return result
}

export const cancelService = {
  clientCancelService,
  removeServiceByClient 
}