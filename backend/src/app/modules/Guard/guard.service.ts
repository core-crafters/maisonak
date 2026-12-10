import AppError from "../../error/AppError";
import { User } from "../user/user.models";
import httpStatus from "http-status";
import { HourlyRateInput } from "./guard.interface";
import { Payment } from "../Finance/Payment/payment.model";
import Service from "../Service/service.model";
import { Types } from "mongoose";

const serviceWithHourlyRate = async (userId: string) => {

    const guard = await User.findById(userId).select('hourlyRates hasHourlyRate');
    if (!guard) {
        throw new AppError(httpStatus.NOT_FOUND, 'Guard not found');
    }
    return guard;

}





const updateGuardHourlyRates = async (
    userId: string,
    hourlyRates: HourlyRateInput[]
) => {
    // basic sanity check
    if (!Array.isArray(hourlyRates) || hourlyRates.length === 0) {
        throw new AppError(
            httpStatus.BAD_REQUEST,
            'Hourly rates data is required'
        );
    }

    const updatedUser = await User.findByIdAndUpdate(
        userId,
        {
            $set: {
                hourlyRates: hourlyRates.map((item) => ({
                    guardType: item.guardType,
                    offeredService: item.offeredService ?? [],
                    keySkills: item.keySkills ?? [],
                    rate: item.rate,
                })),
                hasHourlyRate: true,
            },
        },
        {
            new: true,
            runValidators: true,
        }
    );

    if (!updatedUser) {
        throw new AppError(httpStatus.NOT_FOUND, 'User not found');
    }

    return updatedUser;
};


const getGuardEarningDetails = async (guardId: string) => {
    const guardObjectId = new Types.ObjectId(guardId);

    const now = new Date();
    const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const currentMonthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 1);
    const prevMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const prevMonthEnd = new Date(now.getFullYear(), now.getMonth(), 1);

    // ─── 1. Total Earning ───────────────────────────────────────────────
    const totalEarningResult = await Payment.aggregate([
        {
            $match: {
                userId: guardObjectId,
                paymentType: 'guard_earning',
                status: 'paid',
            },
        },
        {
            $group: {
                _id: null,
                total: { $sum: '$amount' },
            },
        },
    ]);
    const totalEarning = totalEarningResult[0]?.total ?? 0;

    // ─── 2. Monthly Earning ─────────────────────────────────────────────
    const monthlyEarningResult = await Payment.aggregate([
        {
            $match: {
                userId: guardObjectId,
                paymentType: 'guard_earning',
                status: 'paid',
                createdAt: { $gte: prevMonthStart, $lt: currentMonthEnd },
            },
        },
        {
            $group: {
                _id: {
                    $cond: [
                        { $gte: ['$createdAt', currentMonthStart] },
                        'current',
                        'prev',
                    ],
                },
                total: { $sum: '$amount' },
            },
        },
    ]);

    const currentMonthEarning =
        monthlyEarningResult.find((r) => r._id === 'current')?.total ?? 0;
    const prevMonthEarning =
        monthlyEarningResult.find((r) => r._id === 'prev')?.total ?? 0;

    // ─── 3. Complete Service Count ──────────────────────────────────────
    const completeService = await Service.countDocuments({
        guardId: guardObjectId,
        status: 'complete',
    });

    // ─── 4. Monthly Complete ────────────────────────────────────────────
    const monthlyCompleteResult = await Service.aggregate([
        {
            $match: {
                guardId: guardObjectId,
                status: 'complete',
                updatedAt: { $gte: prevMonthStart, $lt: currentMonthEnd },
            },
        },
        {
            $group: {
                _id: {
                    $cond: [
                        { $gte: ['$updatedAt', currentMonthStart] },
                        'current',
                        'prev',
                    ],
                },
                count: { $sum: 1 },
            },
        },
    ]);

    const currentMonthComplete =
        monthlyCompleteResult.find((r) => r._id === 'current')?.count ?? 0;
    const prevMonthComplete =
        monthlyCompleteResult.find((r) => r._id === 'prev')?.count ?? 0;

    // ─── 5. Average Rating ──────────────────────────────────────────────
    const userData = await User.findById(guardObjectId).select(
        'totalRating averageRating isUserActive'
    );
    const averageRating = {
        totalRating: userData?.totalRating ?? 0,
        averageRating: userData?.averageRating ?? 0,
    };

    // ─── 6. Active Duty (today's running service) ───────────────────────
    // Service must have status='start', today must be between startDate and endDate
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const todayEnd = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() + 1
    );

    const activeDutyService = await Service.findOne({
        guardId: guardObjectId,
        // leaveOrKickUserIds: { $ne: guardObjectId },
        status: 'start',
        startDate: { $lte: todayEnd },
        endDate: { $gte: todayStart },
    }).populate("clientId","fullName").select('startDate endDate startTime endTime isMultiBooking guardServiceCategory location');

    const activeDuty = activeDutyService
        ? { _id: activeDutyService._id,
            startDate: activeDutyService.startDate,
            endDate: activeDutyService.endDate,
            startTime: activeDutyService.startTime,
            endTime: activeDutyService.endTime,
            isMultiBooking: activeDutyService.isMultiBooking,
            guardServiceCategory: activeDutyService.guardServiceCategory,
            fullName: (activeDutyService.clientId as any)?.fullName || '',
            location: activeDutyService.location
        }
        : null;

    // ─── Result ─────────────────────────────────────────────────────────
    return {
        totalEarning,
        monthlyEarning: {
            currentMonthEarning,
            prevMonthEarning,
        },
        completeService,
        monthlyComplete: {
            currentMonthComplete,
            prevMonthComplete,
        },
        averageRating,
        activeDuty,
        isUserActive:userData?.isUserActive || false
    };
};
export const guardService = { serviceWithHourlyRate, updateGuardHourlyRates, getGuardEarningDetails };