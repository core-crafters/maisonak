
import { Schema, model } from 'mongoose';
import { IService } from './service.interface';
import { GUARD_SERVICE_TYPES_ENUM } from '../user/user.constants';
import { AddressSchema } from '../../utils/locationWithLatLan';
import { string } from 'zod';
import ServiceCounter from '../serviceCounter/serviceCounter.model';
import { SERVICE_STATUS, SERVICE_STATUS_ENUM } from './service.constant';



const serviceSchema = new Schema<IService>(
    {
        customServiceId: {
            type: String,
        },
        guardServiceCategory: {
            type: String,
            enum: GUARD_SERVICE_TYPES_ENUM,
            required: [true, 'Guard service category is required'],
        },
        isMultiBooking: {
            type: Boolean,
            default: false
        },
        totalGuards: {
            type: Number,
            default: 1
        },
        startDate: {
            type: Date,
            required: [true, 'Start date is required'],
        },
        endDate: {
            type: Date,
            required: [true, 'End date is required'],
        },
        startTime: {
            type: Date,
            required: [true, 'Start time is required'],
        },
        endTime: {
            type: Date,
            required: [true, 'End time is required'],
        },
        perHourRate: {
            type: Number,
            required: [true, 'Per hour rate is required'],
        },
        perDayTotalHours: {
            type: Number,
            required: [true, 'Per day total hours is required'],
        },
        totalDays: {
            type: Number,
            required: [true, 'Total days is required'],
        },
        fare: {
            type: Number,
            default: 0
        },
        adminCommitionPercentage: {
            type: Number,
            default: 0
        },
        netFare: {
            type: Number,
            default: 0
        },
        location: {
            type: AddressSchema,
            required: [true, 'Location is required'],
        },
        guardId: {
            type: [Schema.Types.ObjectId],
            ref: 'User',
            required: [true, 'Guard is required'],
        },
        clientId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'Client is required'],
        },
        status: {
            type: String,
            enum: SERVICE_STATUS_ENUM,
            default: SERVICE_STATUS.PENDING,
        },
        paymentId: {
            type: String,
            default: ''
        },
        paymentStatus: {
            type: String,
            enum: ['pending', 'paid', 'failed'],
            default: 'pending',
        },
        extraNote: {
            type: String
        },
        leaveOrKickUserIds: {
            type: [Schema.Types.ObjectId],
            ref: 'User',
            default: []
        },

        groupChatId: {
            type: Schema.Types.ObjectId,
            ref: 'Chat',
            default: undefined
        },
        refundPercentage: {
            type: Number,
        },
        refundAmount: {
            type: Number,
        },
        cancelByUserId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            default: undefined
        },
        expireDate:{
            type: Date
        }


    },
    { timestamps: true }
);

serviceSchema.index({ guardId: 1, clientId: 1 });
serviceSchema.index({ paymentId: 1 });
serviceSchema.index({ customServiceId: 1 });
serviceSchema.pre<IService>("save", async function (next) {
    if (this.customServiceId) {
        return next();
    }

    const counter = await ServiceCounter.findOneAndUpdate(
        { name: "service" },
        { $inc: { seq: 1 } },
        { new: true, upsert: true }
    );

    const paddedNumber = counter.seq.toString();
    this.customServiceId = `service-${paddedNumber}`;

    next();
});

const Service = model<IService>('Service', serviceSchema);
export default Service;






