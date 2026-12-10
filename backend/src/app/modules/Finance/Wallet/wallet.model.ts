
import { Schema, model } from 'mongoose';
import { IWallet } from './wallet.interface';


const walletSchema = new Schema<IWallet>(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        availableBalance: {
            type: Number,
            default: 0
        },
        totalEarnings: {
            type: Number,
            default: 0
        }
    },
    { timestamps: true }
);
walletSchema.index({ userId: 1 }, { unique: true });
const Wallet = model<IWallet>('Wallet', walletSchema);
export default Wallet;






