import { Model, Types } from "mongoose";

export interface TGuardService {
    serviceId: Types.ObjectId;
    guardId: Types.ObjectId;
    date: Date;
    startDutyTime: Date;
    endDutyTime?: Date;
}

export type GuardServiceModel = Model<TGuardService>;