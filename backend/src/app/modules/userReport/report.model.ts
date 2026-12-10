import { Schema, model, Error, Query } from 'mongoose';
import { User } from '../user/user.models';
import { ReportModel, TReport } from './report.interface';

// Report Schema
const reportSchema = new Schema<TReport>(
    {
        reporterId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        reportedId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        serviceId: {
            type: Schema.Types.ObjectId,
            ref: 'Service', // replace with your actual service model name
            // required: true,
        },
        targetType: {
            type: String,
            enum: ['user', 'message', 'review'],
        },
        targetId: {
            type: Schema.Types.ObjectId,
        },
        reason: {
            type: String,
            required: true,
        },
        details: {
            type: String,
            default: '',
        },
        status: {
            type: String,
            enum: ['pending', 'reviewed', 'resolved'],
            default: 'pending',
        },
    },
    {
        timestamps: true,
        toJSON: {
            virtuals: false,
        },
    },
);

// Indexes for faster querying
reportSchema.index({ reporterId: 1 });
reportSchema.index({ reportedId: 1 });
reportSchema.index({ serviceId: 1 });
reportSchema.index({ targetType: 1, targetId: 1 });
reportSchema.index({ createdAt: -1 });

// Increment reported user's reportCount after creating a report
reportSchema.post('save', async function (doc, next) {
    try {
        await User.findByIdAndUpdate(doc.reportedId, { $inc: { reportCount: 1 } });
    } catch (err) {
        console.error('Failed to increment reportCount', err);
    }
    next();
});

// Filter out deleted users
reportSchema.pre<Query<any, TReport>>(/^find/, function (next) {
    this.populate('reporterId', 'fullName email role')
        .populate('reportedId', 'fullName email role')
        .populate('serviceId', 'customServiceId');
    next();
});

reportSchema.post(
    'save',
    function (error: Error, doc: any, next: (error?: Error) => void): void {
        next(error);
    },
);

export const Report = model<TReport, ReportModel>('Report', reportSchema);
