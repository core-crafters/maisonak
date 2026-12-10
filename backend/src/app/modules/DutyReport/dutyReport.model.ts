import { model, Schema } from "mongoose";
import { TDutyReport } from "./dutyReport.interface";

const dutyReportSchema = new Schema<TDutyReport>(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        serviceId: {
            type: Schema.Types.ObjectId,
            ref: 'Service', // replace with your actual service model name
            required: true,
        },
        images: {
            type: [String],
            default: [],
        },
        comment: {
            type: String,
            default: '',
        },

    },
    { timestamps: true }
)

dutyReportSchema.index({ userId: 1, serviceId: 1 });
export const DutyReport = model<TDutyReport>('DutyReport', dutyReportSchema);