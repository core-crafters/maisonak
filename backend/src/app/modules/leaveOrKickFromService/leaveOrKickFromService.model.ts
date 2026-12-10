import { Schema, model } from "mongoose";
import {
    TLeaveOrKickFromService,
    LeaveOrKickFromServiceModel,
} from "./leaveOrKickFromService.interface";

const leaveOrKickFromServiceSchema = new Schema<TLeaveOrKickFromService>(
    {
        serviceId: {
            type: Schema.Types.ObjectId,
            ref: "Service",
            required: [true, "Service ID is required"],
        },
        clientId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: [true, "Client ID is required"],
        },
        guardId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: [true, "Guard ID is required"],
        },
        reason: {
            type: String,
            required: [true, "Reason is required"],
            trim: true,
        },
        description: {
            type: String,
            default: "",
            trim: true,
        },
        isLeaveFromService: {
            type: Boolean,
            required: true,
            default: true, // true = leave, false = kicked
        },
        // approved by admin  or guard (if client is leaving) or client (if guard is being kicked)
        status:{
            type: String,
            enum: ["pending", "approved", "rejected"],
            default: "pending",
        }
    },
    {
        timestamps: true,
    }
);

// Indexes for faster querying
leaveOrKickFromServiceSchema.index({ serviceId: 1 ,guardId: 1 });
leaveOrKickFromServiceSchema.index({ clientId: 1 });
leaveOrKickFromServiceSchema.index({ guardId: 1 });
leaveOrKickFromServiceSchema.index({ createdAt: -1 });

export const LeaveOrKickFromService = model<
    TLeaveOrKickFromService,
    LeaveOrKickFromServiceModel
>("LeaveOrKickFromService", leaveOrKickFromServiceSchema);