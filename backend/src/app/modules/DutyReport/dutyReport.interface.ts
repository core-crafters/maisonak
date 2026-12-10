import { Types } from "mongoose";

export interface TDutyReport {
  userId: Types.ObjectId;
  serviceId: Types.ObjectId;
  images: string[];
  comment: string;
  createdAt: Date;
  updatedAt: Date;
}