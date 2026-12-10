import { Types } from "mongoose";

export interface IWallet extends Document {
    userId: Types.ObjectId;
    availableBalance: number;
    totalEarnings: number
}


export interface IWithdraw {
  userId: Types.ObjectId;
  amount: number;
  previousBalance: number;
  status: "pending" | "approved" | "rejected";
  createdAt?: Date;
  updatedAt?: Date;
}