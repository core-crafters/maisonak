import { Document, Types } from "mongoose";
import { IAddress } from "../../interface/common.interface";

export interface ISOS extends Document {
    title: string;
    description: string;
    rate: number;
    icon: string;
    createdAt: Date;
    updatedAt: Date;
}


export interface ISOSService extends Document {
    sosId: Types.ObjectId;
    guardIds: Types.ObjectId[];
    clientId: Types.ObjectId;
    status: "pending" | "active" | "completed" | "cancelled";
    location: IAddress;
    description: string;
    liveLocationURL: string;
    createdAt: Date;
    updatedAt: Date;
}