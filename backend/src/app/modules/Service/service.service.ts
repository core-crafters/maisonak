import AppError from "../../error/AppError"
import { USER_ROLE } from "../user/user.constants"
import { User } from "../user/user.models"
import { ICreateMultiService, IService } from "./service.interface"
import httpStatus from "http-status"
import Service from "./service.model"
import RatingService from "../Rating/rating.service"
import { SERVICE_STATUS, SERVICE_STATUS_INTERFACE } from "./service.constant"
import { emitNotification, multiBookingNotification, serviceJoinNotification } from "../../../socketIo"
import { IJwtPayload } from "../auth/auth.interface"
import QueryBuilder from "../../builder/QueryBuilder"
import { getAvailableNearbyGuardsForMultiBooking, getServiceDetailsForClient, getServiceDetailsForGuard } from "./service.utils"
import { LeaveOrKickFromService } from "../leaveOrKickFromService/leaveOrKickFromService.model"
import mongoose from "mongoose"
import { GuardService } from "../guardService/guardService.model"
import { Payment } from "../Finance/Payment/payment.model"
import { Favorite } from "../favorite/favorite.model"
import Wallet from "../Finance/Wallet/wallet.model"
import { NOTIFICATION_TYPE } from "../notifications/notification.constant"
import { getAdminId } from "../../db/adminStore"
import round2 from "../../utils/round2"
import ServiceCategory, { IServiceCategory } from "./serviceCategory.model"
import { isBlockedEitherWay } from "../Block/block.service"

const hireSingleGuard = async (clientId: string, payload: IService) => {
    const { totalDays, perDayTotalHours, perHourRate } = payload

    for (const guardId of payload.guardId || []) {
        if (await isBlockedEitherWay(clientId, guardId.toString())) {
            throw new AppError(httpStatus.FORBIDDEN, 'Booking is unavailable between blocked users')
        }
    }

    if (!totalDays || !perDayTotalHours || !perHourRate) {
        throw new AppError(httpStatus.BAD_REQUEST, 'Please provide totalDays, perDayTotalHours and perHourRate')
    }

    const getAdminCommitionPercentageData = await User.findOne({ role: USER_ROLE.ADMIN })

    if (!getAdminCommitionPercentageData) {
        throw new AppError(httpStatus.NOT_FOUND, 'Admin not found')
    }
    const adminCommitionPercentage = Number(getAdminCommitionPercentageData.adminCommitionPercentage) ?? 5
    const fare = totalDays * perDayTotalHours * perHourRate;
    const netFare = (fare * (100 + adminCommitionPercentage)) / 100

    const serviceData = {
        ...payload,
        clientId,
        fare,
        adminCommitionPercentage,
        netFare
    }

    const service = await Service.create(serviceData)
    if (!service) {
        throw new AppError(httpStatus.BAD_REQUEST, 'Service not created')
    }
    return service
}

const hireMultipleGuard = async (clientId: string, payload: ICreateMultiService) => {
    const { totalDays, perDayTotalHours, perHourRate } = payload
    const userDetails = await User.findById(clientId).lean();

    if (!userDetails) {
        throw new AppError(httpStatus.NOT_FOUND, 'Client not found')
    }
    if (userDetails.isVerifiedOrganization !== true) {
        throw new AppError(httpStatus.BAD_REQUEST, 'Organization not verified')
    }
    const getAdminCommitionPercentageData = await User.findOne({ role: USER_ROLE.ADMIN })

    if (!getAdminCommitionPercentageData) {
        throw new AppError(httpStatus.NOT_FOUND, 'Admin not found')
    }
    const adminCommitionPercentage = Number(getAdminCommitionPercentageData.adminCommitionPercentage) ?? 5
    const fare = totalDays * perDayTotalHours * perHourRate;
    const netFare = round2((fare * (100 + adminCommitionPercentage)) / 100)

    const serviceData = {
        ...payload,
        clientId,
        fare,
        expireDate: new Date(Date.now() + 5 * 60 * 1000),
        adminCommitionPercentage,
        netFare
    }

    const service = await Service.create(serviceData)
    if (!service) {
        throw new AppError(httpStatus.BAD_REQUEST, 'Service not created')
    }


    const { coordinates } = service.location.location;

    const nearbyGuards = await getAvailableNearbyGuardsForMultiBooking(
        coordinates[1],
        coordinates[0],
        service.startDate,
        service.endDate,
        service.guardServiceCategory,
        13,
        clientId,
    );
    console.log('nearbyGuards==>', nearbyGuards)
    const serviceDetails = await Service.findById(service._id)
        .populate([
            {
                path: "clientId",
                select: "fullName profileImage"
            }
        ])
        .lean();

    await multiBookingNotification(nearbyGuards, serviceDetails);

    return service

}


const getGuardProfileForHire = async (
    guardId: string,
    guardServiceType: string,
    clientId?: string
) => {
    // Run user fetch and hired count in parallel
    const [userData, hiredCount] = await Promise.all([
        User.findById(guardId).select('-isBlocked -isVerifiedByAdmin -hasCompletedProfile -isDeleted -passwordChangedAt -loginWth -updatedAt -__v').lean(),
        Service.countDocuments({
            guardId,
            status: 'completed',
        }),
    ]);

    if (!userData) {
        throw new AppError(httpStatus.NOT_FOUND, 'Guard not found');
    }

    let isFavorite = false;

    if (clientId) {
        const favoriteData = await Favorite.findOne({ clientId }).lean();

        if (favoriteData?.favoriteUserIds?.some(id => id.toString() === guardId)) {
            isFavorite = true;
        }
    }

    return {
        ...userData,
        guardServiceType,
        hiredCount,
        isFavorite,
    };
};

const guardConfirmation = async (serviceId: string, guardId: string, type: string) => {

    const serviceData = await Service.findById(serviceId)
    if (!serviceData) {
        throw new AppError(httpStatus.NOT_FOUND, 'Service not found')
    }
    const isGuardAssigned = serviceData.guardId
        .map(id => id.toString())
        .includes(guardId);

    if (!isGuardAssigned) {
        throw new AppError(
            httpStatus.UNAUTHORIZED,
            'You are not authorized to update this service'
        );
    }
    if (serviceData.status !== SERVICE_STATUS.PENDING) {
        throw new AppError(httpStatus.BAD_REQUEST, 'Service already ' + serviceData.status)
    }

    if (type == 'accept') {
        const hasAnotherService = await Service.findOne({
            guardId: { $in: [guardId] },
            startDate: { $gte: serviceData.startDate },
            endDate: { $lte: serviceData.endDate },
            status: { $in: [SERVICE_STATUS.START, SERVICE_STATUS.PAYMENT, SERVICE_STATUS.TO_CONFIRM] }
        })
        if (hasAnotherService) {
            throw new AppError(httpStatus.BAD_REQUEST, 'You are already assigned to another service')
        }
        serviceData.status = SERVICE_STATUS.TO_CONFIRM
        await serviceData.save()

        await emitNotification({
            senderId: serviceData.clientId as any,
            receiverId: guardId as any,
            message: { title: "Your service has been accepted" },
            type: NOTIFICATION_TYPE.NEW_MESSAGE
        })
        return serviceData
    } else if (type == 'reject') {
        const removeService = await Service.findByIdAndDelete(serviceId)
        await emitNotification({
            senderId: guardId as any,
            receiverId: serviceData.clientId as any,
            message: { title: "Your service has been rejected" },
            type: NOTIFICATION_TYPE.NEW_MESSAGE
        })
        if (!removeService) {
            throw new AppError(httpStatus.BAD_REQUEST, 'Service not found')
        }
        return null
    } else {
        throw new AppError(httpStatus.BAD_REQUEST, 'Invalid type')
    }


}
const getServiceStatusWise = async (
    userData: IJwtPayload,
    allQuery: Record<string, any>
) => {
    const { status, ...query } = allQuery;

    const filterQuery: Record<string, any> = {};

    /**
     * 🔹 Role Based Filter
     */
    if (userData.role === USER_ROLE.CLIENT) {
        filterQuery.clientId = userData.userId;
    }

    if (userData.role === USER_ROLE.GUARD) {
        filterQuery.guardId = userData.userId;
    }

    /**
     * 🔹 Status Validation with Default
     */
    const validStatuses = Object.values(SERVICE_STATUS);

    filterQuery.status =
        status && validStatuses.includes(status)
            ? status
            : SERVICE_STATUS.PENDING;

    /**
     * 🔹 Base Query
     */
    let baseQuery = Service.find(filterQuery).lean();

    /**
     * 🔹 Role Based Field Control
     */
    if (userData.role === USER_ROLE.CLIENT) {
        baseQuery = baseQuery.select('-groupChatId -leaveOrKickUserIds -extraNote -paymentStatus -paymentId -clientId -guardId  -adminCommitionPercentage -adminCommitionPercentage -fare -totalDays -perDayTotalHours -perHourRate  -totalGuards');
    }

    if (userData.role === USER_ROLE.GUARD) {
        baseQuery = baseQuery
            .select('-groupChatId -leaveOrKickUserIds -extraNote -paymentStatus -paymentId -clientId -guardId  -adminCommitionPercentage -adminCommitionPercentage  -totalDays -perDayTotalHours -perHourRate -totalGuards')
            .populate({
                path: 'clientId',
                select: 'fullName profileImage',
            });
    }

    /**
     * 🔹 Query Builder (filter, sort, pagination, fields)
     */
    const queryBuilder = new QueryBuilder(baseQuery, query)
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
        data: result ?? [],
    };
};
const getServiceDetails = async (userData: IJwtPayload, serviceId: string) => {
    if (userData.role === USER_ROLE.CLIENT) {
        return await getServiceDetailsForClient(userData.userId, serviceId)
    } else if (userData.role === USER_ROLE.GUARD) {
        return await getServiceDetailsForGuard(userData.userId, serviceId)
    } else {
        throw new AppError(httpStatus.UNAUTHORIZED, 'You are not authorized to update this service')
    }
}

const guardJoinMultiBookingService = async (
    guardId: string,
    serviceId: string
) => {
    const existingService = await Service.findById(serviceId).select('clientId');
    if (!existingService) {
        throw new AppError(httpStatus.NOT_FOUND, "Service not found");
    }
    if (await isBlockedEitherWay(guardId, existingService.clientId.toString())) {
        throw new AppError(httpStatus.FORBIDDEN, 'You cannot join a service for a blocked user');
    }

    const service = await Service.findOneAndUpdate(
        {
            _id: serviceId,
            isMultiBooking: true,
            guardId: { $ne: guardId },
            $expr: { $lt: [{ $size: "$guardId" }, "$totalGuards"] },
        },
        {
            $push: { guardId: guardId },
        },
        { new: true }
    );

    if (!service) {
        const existing = await Service.findById(serviceId);
        if (!existing) {
            throw new AppError(httpStatus.NOT_FOUND, "Service not found");
        }

        if (existing.guardId.map(id => id.toString()).includes(guardId)) {
            throw new AppError(
                httpStatus.BAD_REQUEST,
                "You already joined this service"
            );
        }

        if (existing.guardId.length >= existing.totalGuards) {
            throw new AppError(
                httpStatus.BAD_REQUEST,
                "Service booking limit exceeded"
            );
        }

        throw new AppError(httpStatus.BAD_REQUEST, "Unable to join service");
    }

    const notificationData = {
        clientId: service.clientId,
        payload: {
            totalGuard: service.guardId.length
        }

    }
    await serviceJoinNotification(notificationData);
    return service;
};

const getMultiBookingGuardList = async (serviceId: string) => {
    const serviceData = await Service.findById(serviceId).populate({ path: 'guardId', select: 'profileImage fullName averageRating totalRating address' }).lean();
    if (!serviceData) {
        throw new AppError(httpStatus.NOT_FOUND, 'Service not found');
    }
    return serviceData.guardId || [];
}
const completeServiceAndPayment = async (
    clientId: string,
    serviceId: string
) => {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const serviceData = await Service.findById(serviceId).session(session);

        if (!serviceData) {
            throw new AppError(httpStatus.NOT_FOUND, "Service not found");
        }

        if (serviceData.clientId.toString() !== clientId) {
            throw new AppError(
                httpStatus.UNAUTHORIZED,
                "You are not authorized to complete this service"
            );
        }

        if (serviceData.status === SERVICE_STATUS.COMPLETE) {
            throw new AppError(
                httpStatus.BAD_REQUEST,
                "Service is already completed"
            );
        }

        const { perHourRate, perDayTotalHours } = serviceData;

        const createdPayments = [];

        const removedGuardIds =
            serviceData.leaveOrKickUserIds?.map((id) => id.toString()) || [];

        for (const guard of serviceData.guardId) {
            const workedDays = await GuardService.countDocuments({
                serviceId: serviceId,
                guardId: guard,
            }).session(session);

            if (workedDays === 0) continue;

            const amount = workedDays * perHourRate * perDayTotalHours;

            const isRemoved = removedGuardIds.includes(guard.toString());

            const payment = await Payment.create(
                [
                    {
                        userId: guard,
                        paymentType: "guard_earning",
                        amount,
                        serviceId: serviceId,
                        status: isRemoved ? "pending" : "paid",
                        workDays: workedDays,
                        adminApproveStatus: isRemoved ? "pending" : "approved",
                    },
                ],
                { session }
            );

            if (!isRemoved) {
                await Wallet.findOneAndUpdate(
                    { userId: guard },
                    { $inc: { availableBalance: amount, totalEarnings: amount } },
                    { upsert: true, new: true, session }
                );

                await emitNotification({
                    senderId: clientId as any,
                    receiverId: guard as any,
                    message: { title: "Payment received" },
                    type: NOTIFICATION_TYPE.PAYMENT_RECEIVED,
                });
            }

            createdPayments.push(payment[0]);
        }

        serviceData.status = SERVICE_STATUS.COMPLETE;
        await serviceData.save({ session });

        await session.commitTransaction();
        session.endSession();

        return createdPayments;
    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        throw error;
    }
};
const adminApproveOrRejectGuestPayment = async (id: string, isApproved: boolean) => {
    const serviceData = await LeaveOrKickFromService.findById(id);
    if (!serviceData) {
        throw new AppError(httpStatus.NOT_FOUND, 'Service not found');
    }
    if (serviceData.status !== 'pending') {
        throw new AppError(httpStatus.BAD_REQUEST, `Status is ${serviceData.status}`)
    }
    serviceData.status = isApproved ? "approved" : "rejected";
    await serviceData.save();
    if (isApproved) {
        const updatePayment = await Payment.findOneAndUpdate(
            { serviceId: serviceData.serviceId, userId: serviceData.guardId, paymentType: 'guard_earning' },
            { adminApproveStatus: 'approved', status: 'paid' },
            { new: true }
        )
        if (updatePayment) {

            await Wallet.findOneAndUpdate(
                { userId: serviceData.guardId },
                { $inc: { availableBalance: updatePayment.amount, totalEarnings: updatePayment.amount } },
                { upsert: true, new: true }
            );
            await emitNotification({
                senderId: serviceData.clientId as any,
                receiverId: serviceData.guardId as any,
                message: { title: "Payment received" },
                type: NOTIFICATION_TYPE.PAYMENT_RECEIVED,
            });
        }
    } else {
        const updatePayment = await Payment.findOneAndUpdate(
            { serviceId: serviceData.serviceId, userId: serviceData.guardId, paymentType: 'guard_earning' },
            { adminApproveStatus: 'rejected' },
            { new: true }
        )
        await emitNotification({
            senderId: serviceData.clientId as any,
            receiverId: serviceData.guardId as any,
            message: { title: "Payment rejected" },
            type: NOTIFICATION_TYPE.PAYMENT_REJECTED,
        });
    }
    return serviceData;
}
const adminGetAllService = async (query: Record<string, any>) => {
    const queryBuilder = new QueryBuilder(
        Service.find().populate([
            {
                path: 'clientId',
                select: 'fullName profileImage',
            },
            {
                path: 'guardId',
                select: 'fullName profileImage',
            }
        ]),
        query
    )
        .search(['clientId.fullName'])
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
};
const startService = async (userData: IJwtPayload, serviceId: string) => {
    const service = await Service.findById(serviceId)
    if (!service) {
        throw new AppError(httpStatus.NOT_FOUND, 'Service not found')
    }
    if (userData.role === USER_ROLE.CLIENT) {
        if (service.clientId.toString() !== userData.userId) {
            throw new AppError(httpStatus.UNAUTHORIZED, 'You are not authorized to start this service')
        }
        if (service.status === SERVICE_STATUS.START) {
            throw new AppError(httpStatus.BAD_REQUEST, 'Service already started')
        }

        if (service.status !== SERVICE_STATUS.PAYMENT) {
            throw new AppError(httpStatus.BAD_REQUEST, `Something went wrong. Service status is ${service.status}`)
        }
        service.status = SERVICE_STATUS.START
        await service.save()
        return service;
    } else if (userData.role === USER_ROLE.GUARD) {
        const isGuardAssigned = service.guardId
            .map(id => id.toString())
            .includes(userData.userId);
        if (!isGuardAssigned) {
            throw new AppError(httpStatus.UNAUTHORIZED, 'You are not authorized to start this service')
        }
        if (service.status === SERVICE_STATUS.START) {
            throw new AppError(httpStatus.BAD_REQUEST, 'Service already started')
        }
        if (service.status !== SERVICE_STATUS.PAYMENT) {
            throw new AppError(httpStatus.BAD_REQUEST, `Something went wrong. Service status is ${service.status}`)
        }
        service.status = SERVICE_STATUS.START
        await service.save()
        return service
    } else {
        throw new AppError(httpStatus.UNAUTHORIZED, 'You are not authorized to start this service')
    }
}
const adminFetchKickOrLeaveList = async (query: Record<string, any>) => {
    const queryBuilder = new QueryBuilder(
        LeaveOrKickFromService.find().populate([
            {
                path: 'clientId',
                select: 'fullName profileImage',
            },
            {
                path: 'guardId',
                select: 'fullName profileImage',
            }
        ]),
        query
    )
        .search(['clientId.fullName'])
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

const guardGetMoneyFromServiceToWallet = async (guardId: string, serviceId: string) => {
    const paymentData = await Payment.findOne({ serviceId: serviceId, userId: guardId, paymentType: 'guard_earning' });
    if (!paymentData) {
        throw new AppError(httpStatus.NOT_FOUND, 'Payment not found')
    }
    if (paymentData.adminApproveStatus === 'pending') {
        throw new AppError(httpStatus.BAD_REQUEST, 'Admin has not approved the payment yet')
    }
    if (paymentData.adminApproveStatus === 'rejected') {
        throw new AppError(httpStatus.BAD_REQUEST, 'Admin has rejected the payment')
    }
    if (paymentData.status === 'paid') {
        throw new AppError(httpStatus.BAD_REQUEST, 'Payment already paid')
    }
    const updateGuardWalletBalance = await Wallet.findOneAndUpdate(
        { userId: guardId }, { $inc: { availableBalance: paymentData.amount, totalEarnings: paymentData.amount } }, { new: true });
    if (!updateGuardWalletBalance) {
        throw new AppError(httpStatus.BAD_REQUEST, 'Something went wrong')
    }
    paymentData.status = 'paid'
    await paymentData.save();

    await emitNotification({
        senderId: getAdminId() as any,
        receiverId: guardId as any,
        message: { title: "Payment received" },
        type: NOTIFICATION_TYPE.PAYMENT_RECEIVED,
    })
    return paymentData

}

const guardWorkDateList = async (guardId: string) => {
    const today = new Date();

    const hiredServices = await Service.find({
        guardId: guardId,
        status: { $in: [SERVICE_STATUS.PAYMENT, SERVICE_STATUS.START] },
        endDate: { $gte: today }
    }).select("startDate endDate");

    return hiredServices
}

const createServiceCategory = async (payload: any) => {
    const result = await ServiceCategory.create(payload);
    return result
}
const updateServiceCategory = async (
    id: string,
    payload: Partial<IServiceCategory>
) => {


    delete payload.categoryKey;

    const result = await ServiceCategory.findByIdAndUpdate(
        id,
        payload,
        {
            new: true,
            runValidators: true,
        }
    );

    return result;
};

const getAllServiceCategory = async (userData: IJwtPayload) => {

    if (userData?.role === USER_ROLE.ADMIN) {
        const result = await ServiceCategory.find();
        return result
    }
    const result = await ServiceCategory.find({ isActive: true });
    return result
}
export const userHiringService = {
    hireSingleGuard,
    guardJoinMultiBookingService,
    getGuardProfileForHire,
    guardConfirmation,
    getServiceStatusWise,
    getServiceDetails,
    hireMultipleGuard,
    getMultiBookingGuardList,
    completeServiceAndPayment,
    adminApproveOrRejectGuestPayment,
    adminGetAllService,
    startService,
    adminFetchKickOrLeaveList,
    guardGetMoneyFromServiceToWallet,
    guardWorkDateList,
    createServiceCategory,
    updateServiceCategory,
    getAllServiceCategory
}