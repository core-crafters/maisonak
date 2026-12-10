import { Types } from 'mongoose';
import Rating from './rating.model';
import AppError from '../../error/AppError';
import httpStatus from 'http-status';
import { User } from '../user/user.models';

export const getRatingDetails = async (rateeId: string): Promise<{
  averageRating: number;
  totalRatings: number;
}> => {
  if (!Types.ObjectId.isValid(rateeId)) {
    throw new AppError(httpStatus.BAD_REQUEST, 'Invalid rateeId');
  }

  const ratingStats = await Rating.aggregate([
    { $match: { ratee: new Types.ObjectId(rateeId) } },
    {
      $group: {
        _id: '$ratee',
        totalRatings: { $sum: 1 },
        averageRating: { $avg: '$rating' },
      },
    },
  ]);

  const rating =
    ratingStats[0] || {
      totalRatings: 0,
      averageRating: 0,
    };

  return {
    totalRatings: rating.totalRatings || 0,
    averageRating: Number(rating.averageRating?.toFixed(1)) || 0,
  };
};


export const updateUserRatingCount = async (userId: string, rating: number) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new AppError(httpStatus.NOT_FOUND, 'User not found');
  }
  const averageRating = ((user?.totalRating ?? 0) * (user.averageRating ?? 0) + rating) / ((user?.totalRating ?? 0) + 1);
  user.averageRating = averageRating;
  user.totalRating = (user.totalRating ?? 0) + 1;
  await user.save();
}


export const clientCreateRating=async(raterId: string,rateeIds: string[],rating: number,comment?: string)=>{
  
}

export const guardCreateRating=async(raterId: string,rateeId: string,serviceId: string,rating: number,comment?: string)=>{
  
}