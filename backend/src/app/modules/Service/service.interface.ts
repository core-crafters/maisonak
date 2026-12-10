
import { Types } from 'mongoose';
import { GUARD_SERVICE_TYPES_INTERFACE } from '../user/user.constants';
import { IAddress } from '../../interface/common.interface';
import { createMultiServiceSchema } from './service.validation';
import z from 'zod';

export interface IService {
    guardServiceCategory: GUARD_SERVICE_TYPES_INTERFACE;
    customServiceId:string
    isMultiBooking: boolean;
    totalGuards: number

    startDate: Date;
    endDate: Date;
    expireDate: Date;
    paymentId: string;
    paymentStatus: string;
    startTime: Date;
    endTime: Date;

    perHourRate: number;
    perDayTotalHours: number;
    totalDays: number;

    adminCommitionPercentage: number;
    fare: number;
    netFare: number;

    location: IAddress;

    guardId: Types.ObjectId[]; // because schema uses array
    clientId: Types.ObjectId;
    status: string;
    groupChatId?: Types.ObjectId;
    extraNote: string
    leaveOrKickUserIds?: Types.ObjectId[];
    refundPaymentId?: string;
    refundPercentage?: number;
    refundAmount?: number;
    cancelByUserId?: Types.ObjectId;
    createdAt?: Date;
    updatedAt?: Date;
}


// ✅ Auto-generated TypeScript type
export type ICreateMultiService = z.infer<typeof createMultiServiceSchema>;