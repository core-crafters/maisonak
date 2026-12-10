import { model, Schema } from "mongoose";
import { IWithdraw } from "./wallet.interface";

const withdrawSchema = new Schema<IWithdraw>(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        amount: {
            type: Number,
            required: true,
        },
        previousBalance: {
            type: Number,
            required: true,
        },
        status: {
            type: String,
            enum: ['pending', 'approved', 'rejected'],
            default: 'pending',
        },
    },
    { timestamps: true }
);

export const Withdraw = model<IWithdraw>('Withdraw', withdrawSchema);