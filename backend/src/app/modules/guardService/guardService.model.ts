import { Schema, model } from "mongoose";
import {
    TGuardService,
    GuardServiceModel,
} from "./guardService.interface";

const guardServiceSchema = new Schema<TGuardService>(
    {
        serviceId: {
            type: Schema.Types.ObjectId,
            ref: "Service",
            required: [true, "Service ID is required"],
        },
        guardId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: [true, "Guard ID is required"],
        },
        date: {
            type: Date,
            required: [true, "Date is required"],
        },
        startDutyTime: {
            type: Date,
            default: null,
        },
        endDutyTime: {
            type: Date,
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

// ✅ Compound unique index: same service + guard + date cannot duplicate
guardServiceSchema.index({ serviceId: 1, guardId: 1, date: 1 }, { unique: true });


export const GuardService = model<
    TGuardService,
    GuardServiceModel
>("GuardService", guardServiceSchema);