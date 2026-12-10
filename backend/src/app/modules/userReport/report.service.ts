import { Report } from './report.model';
import { TReport } from './report.interface';
import AppError from '../../error/AppError';
import httpStatus from 'http-status';
import { User } from '../user/user.models';
import QueryBuilder from '../../builder/QueryBuilder';
import mongoose from 'mongoose';
import { Message } from '../Message/chat.model';
import Rating from '../Rating/rating.model';
import Notification from '../notifications/notifications.model';
import { USER_ROLE } from '../user/user.constants';
import { NOTIFICATION_TYPE } from '../notifications/notification.constant';

type ContentReportPayload = Pick<TReport, 'reporterId' | 'reportedId' | 'reason' | 'details'> & {
  targetType: 'user' | 'message' | 'review';
  targetId: mongoose.Types.ObjectId;
};

// Create a report
const createReport = async (payload: TReport) => {
  const { reporterId, reportedId, serviceId, reason, details } = payload;

  // Ensure reported user exists
  const reportedUser = await User.IsUserExistById(reportedId as unknown as string);
  if (!reportedUser) {
    throw new AppError(httpStatus.NOT_FOUND, 'Reported user not found');
  }
  // not complete please check zod validation for serviceId optional
  const report = await Report.create({
    reporterId,
    reportedId,
    serviceId,
    reason,
    details,
  });

  return report;
};

const notifyAdmins = async (reporterId: mongoose.Types.ObjectId, targetType: string) => {
  const admins = await User.find({
    role: { $in: [USER_ROLE.ADMIN, USER_ROLE.SUPER_ADMIN] },
  }).select('_id').lean();

  if (!admins.length) return;

  await Notification.insertMany(
    admins.map((admin) => ({
      senderId: reporterId,
      receiverId: admin._id,
      message: {
        title: 'New content report',
        body: `A ${targetType} report requires moderation within 24 hours.`,
      },
      type: NOTIFICATION_TYPE.REPORT_RECEIVED,
    })),
  );
};

const createContentReport = async (payload: ContentReportPayload) => {
  const { reporterId, targetType, targetId, reason, details } = payload;
  if (!mongoose.Types.ObjectId.isValid(targetId.toString())) {
    throw new AppError(httpStatus.BAD_REQUEST, 'Invalid target ID');
  }

  let responsibleUserId = payload.reportedId.toString();
  if (targetType === 'user') {
    if (!new mongoose.Types.ObjectId(targetId).equals(responsibleUserId)) {
      throw new AppError(httpStatus.BAD_REQUEST, 'Reported user does not match target user');
    }
  } else if (targetType === 'message') {
    const message = await Message.findById(targetId).select('sender').lean();
    if (!message) throw new AppError(httpStatus.NOT_FOUND, 'Message not found');
    responsibleUserId = message.sender.toString();
  } else {
    const review = await Rating.findById(targetId).select('rater').lean();
    if (!review) throw new AppError(httpStatus.NOT_FOUND, 'Review not found');
    responsibleUserId = review.rater.toString();
  }

  const reportedUser = await User.IsUserExistById(responsibleUserId);
  if (!reportedUser) {
    throw new AppError(httpStatus.NOT_FOUND, 'Reported user not found');
  }

  const report = await Report.create({
    reporterId,
    reportedId: responsibleUserId,
    targetType,
    targetId,
    reason,
    details,
  });
  await notifyAdmins(reporterId, targetType);
  return report;
};

// Get reports (optionally filter by reportedId or reporterId)
const adminGetReports = async (query: Record<string, unknown>) => {
  const reportQuery = new QueryBuilder(Report.find(), query).filter().sort().paginate().fields();
  const [result, meta] = await Promise.all([
    reportQuery.modelQuery,
    reportQuery.countTotal()

  ])
  return { result, meta }
};
const updateReport = async (reportId: string) => {
  const report = await Report.findByIdAndUpdate(
    reportId,
    { status: 'resolved' },
    { new: true },
  );
  if (!report) {
    throw new AppError(httpStatus.NOT_FOUND, 'Report not found');
  }
  return report;
}

const moderateReport = async (
  reportId: string,
  action: 'remove_content' | 'restrict_user' | 'resolve',
) => {
  const report = await Report.findById(reportId);
  if (!report) throw new AppError(httpStatus.NOT_FOUND, 'Report not found');

  if (action === 'remove_content') {
    if (report.targetType === 'message') {
      await Message.findByIdAndDelete(report.targetId);
    } else if (report.targetType === 'review') {
      const removedReview = await Rating.findByIdAndDelete(report.targetId).lean();
      if (removedReview) {
        const ratingStats = await Rating.aggregate([
          { $match: { ratee: removedReview.ratee } },
          { $group: { _id: null, totalRating: { $sum: 1 }, averageRating: { $avg: '$rating' } } },
        ]);
        await User.findByIdAndUpdate(removedReview.ratee, {
          totalRating: ratingStats[0]?.totalRating || 0,
          averageRating: Number((ratingStats[0]?.averageRating || 0).toFixed(2)),
        });
      }
    } else {
      throw new AppError(httpStatus.BAD_REQUEST, 'This report has no removable content');
    }
  } else if (action === 'restrict_user') {
    await User.findByIdAndUpdate(report.reportedId, { isBlocked: true });
  }

  report.status = 'resolved';
  await report.save();
  return report;
};
export const reportServices = {
  createReport,
  createContentReport,
  updateReport,
  moderateReport,
  adminGetReports,
};
