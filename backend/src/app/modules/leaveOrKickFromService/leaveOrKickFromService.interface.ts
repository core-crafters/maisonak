import { Model, Types } from "mongoose";

export interface TLeaveOrKickFromService {
    serviceId: Types.ObjectId;
    clientId: Types.ObjectId;
    guardId: Types.ObjectId;
    reason: string;
    description?: string;
    isLeaveFromService: boolean;
    status: "pending" | "approved" | "rejected";
}

export type LeaveOrKickFromServiceModel = Model<TLeaveOrKickFromService>;