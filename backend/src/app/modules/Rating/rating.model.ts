// rating.model.ts
import { Schema, model, Types } from 'mongoose';
import { IAppRating, IRating } from './rating.interface';
import { USER_ROLE } from '../user/user.constants';

const ratingSchema = new Schema<IRating>(
  {

    rater: {
      type: Schema.Types.ObjectId,
      ref: 'User', // which person is giving the rating
      required: true,
    },
    ratee: {
      type: Schema.Types.ObjectId,
      ref: 'User', //  which person is receiving the rating
      required: true,
    },
    serviceId: {
      type: Schema.Types.ObjectId, // for tracking service wise ratings
      ref: 'Service',
      required: true,
    },

    raterRole: {
      type: String,
      enum: [USER_ROLE.GUARD, USER_ROLE.CLIENT],
      required: [true, 'Role is required'],
    },
    rateeRole: {
      type: String,
      enum: [USER_ROLE.GUARD, USER_ROLE.CLIENT],
      required: [true, 'Role is required'],
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
      default: 1
    },
    comment: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);
// 1. Unique rating per booking per rater
ratingSchema.index(
  { rater: 1, serviceId: 1,ratee : 1 },
  { unique: true }
);




const Rating = model<IRating>('Rating', ratingSchema);
export default Rating;



const appRatingSchema = new Schema<IAppRating>(
  {
    raterId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      unique: true,
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
      default: 1
    },
    comment: {
      type: String,
      default: '',
    },
  }, { timestamps: true }
)


export const AppRating = model<IAppRating>('AppRating', appRatingSchema);
