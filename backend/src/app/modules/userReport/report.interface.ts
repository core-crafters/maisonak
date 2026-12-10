import { Document, Model, Types } from 'mongoose';

export interface TReport extends Document {
  reporterId: Types.ObjectId; // User who creates the report
  reportedId: Types.ObjectId; // User being reported
  serviceId?: Types.ObjectId;  // Related service ID
  targetType?: 'user' | 'message' | 'review';
  targetId?: Types.ObjectId;
  reason: string;
  details?: string;
  createdAt?: Date;
  updatedAt?: Date;
  status?: 'pending' | 'reviewed' | 'resolved';
}

export interface ReportModel extends Model<TReport> {}
