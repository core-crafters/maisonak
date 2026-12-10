import { Schema, model } from 'mongoose';
import { IOrganizationPayment } from './payment.interface';
import { PAYMENT_TYPE, PAYMENT_TYPE_ENUM, PAYMENT_TYPE_INTERFACE } from './payment.constant';

export interface IPayment {
    userId: Schema.Types.ObjectId;
    paymentId: string;
    amount: number;
    serviceId: Schema.Types.ObjectId;
    status: 'pending' | 'paid';
    paymentType: PAYMENT_TYPE_INTERFACE;
    workDays?: number;
    refundId?: string;
    adminApproveStatus?: 'pending' | 'approved' | 'rejected';
}

const paymentSchema = new Schema<IPayment>(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        paymentId: {
            type: String,
            unique: true,
            sparse: true,
        },
        paymentType: {
            type: String,
            enum: PAYMENT_TYPE_ENUM,
            default: PAYMENT_TYPE.SERVICE_PAYMENT
        },
        amount: {
            type: Number,
            required: true,
        },
        serviceId: {
            type: Schema.Types.ObjectId,
            ref: 'Service',
            default: undefined
        },
        status: {
            type: String,
            enum: ['pending', 'paid'],
            default: 'pending',
        },
        adminApproveStatus:{
            type: String,
            enum: ['pending', 'approved', 'rejected'],
            default: 'approved',
        },
        refundId:{
            type: String,
            default: undefined      
        },
        workDays: {
            type: Number,
        }

    },
    { timestamps: true }
);

// User payment history (most important)
paymentSchema.index({ userId: 1, createdAt: -1 });

// Service-based lookup
paymentSchema.index({ serviceId: 1 });

// User + status (pending checks)
paymentSchema.index({ userId: 1, status: 1 });
paymentSchema.index({ serviceId: 1, paymentType: 1 });

export const Payment = model<IPayment>('Payment', paymentSchema);



const organizationPaymentSchema = new Schema<IOrganizationPayment>({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    paymentId: {
        type: String,
        required: true,
        unique: true,
    },
    amount: {
        type: Number,
        required: true,
    },
    status: {
        type: String,
        enum: ['pending', 'paid'],
        default: 'pending',
    },
}, { timestamps: true });

// Optional: create index for quick lookups
organizationPaymentSchema.index({ paymentId: 1 }, { unique: true });
organizationPaymentSchema.index({ userId: 1 });
organizationPaymentSchema.index({ status: 1 });

export const OrganizationPayment = model<IOrganizationPayment>('OrganizationPayment', organizationPaymentSchema);

