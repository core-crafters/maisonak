import { Types } from 'mongoose';
import { USER_ROLE_INTERFACE } from '../user/user.constants';

export interface IRating {
  rater: Types.ObjectId;
  ratee: Types.ObjectId ;
  serviceId: Types.ObjectId;
  raterRole: USER_ROLE_INTERFACE;
  rateeRole: USER_ROLE_INTERFACE;
  rating: number;
  comment?: string;
}
export interface IAppRating {
  raterId: Types.ObjectId;
  rating: number;
  comment?: string;
}

export type RatingBreakdown = {
  1: number;
  2: number;
  3: number;
  4: number;
  5: number;
};
