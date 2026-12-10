import { Types } from 'mongoose';
import { USER_ROLE_INTERFACE } from '../user/user.constants';

export interface ICancellation {
  serviceId: Types.ObjectId;
  userId: Types.ObjectId;
  cancelledByRole: USER_ROLE_INTERFACE;
  reason?: string;

  fare: number;
  netFare: number;


  refundAmount: number;
  refundPercentage: number;

  refundStatus: 'pending' | 'processed' | 'failed' | 'not_applicable';
  refundTransactionId?: string;

  createdAt?: Date;
  updatedAt?: Date;
}