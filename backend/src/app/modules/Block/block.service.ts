import httpStatus from 'http-status';
import mongoose from 'mongoose';
import AppError from '../../error/AppError';
import { User } from '../user/user.models';
import { Block } from './block.model';

const validateUserIds = (userId: string, targetId: string) => {
  if (!mongoose.Types.ObjectId.isValid(targetId)) {
    throw new AppError(httpStatus.BAD_REQUEST, 'Invalid user id');
  }

  if (new mongoose.Types.ObjectId(targetId).equals(userId)) {
    throw new AppError(httpStatus.BAD_REQUEST, 'You cannot block yourself');
  }
};

const blockUser = async (userId: string, targetId: string) => {
  validateUserIds(userId, targetId);

  const targetUser = await User.findById(targetId).select('_id');
  if (!targetUser) {
    throw new AppError(httpStatus.NOT_FOUND, 'User not found');
  }

  try {
    return await Block.findOneAndUpdate(
      { blockerId: userId, blockedId: targetId },
      { $setOnInsert: { blockerId: userId, blockedId: targetId } },
      { new: true, upsert: true, setDefaultsOnInsert: true },
    );
  } catch (error: any) {
    if (error?.code === 11000) {
      return Block.findOne({ blockerId: userId, blockedId: targetId });
    }
    throw error;
  }
};

const unblockUser = async (userId: string, targetId: string) => {
  validateUserIds(userId, targetId);
  await Block.deleteOne({ blockerId: userId, blockedId: targetId });
  return null;
};

const getBlockedUsers = async (userId: string) => {
  const rows = await Block.find({ blockerId: userId })
    .populate('blockedId', 'fullName profileImage')
    .lean();

  return rows
    .map((row: any) => row.blockedId)
    .filter(Boolean)
    .map((user: any) => ({
      _id: user._id,
      fullName: user.fullName,
      profileImage: user.profileImage || '',
    }));
};

export const getBlockState = async (userId: string, otherUserId: string) => {
  const [blockedByMe, blockedByOther] = await Promise.all([
    Block.exists({ blockerId: userId, blockedId: otherUserId }),
    Block.exists({ blockerId: otherUserId, blockedId: userId }),
  ]);

  return {
    isBlockedByMe: Boolean(blockedByMe),
    isBlockedByOther: Boolean(blockedByOther),
  };
};

export const isBlockedEitherWay = async (firstUserId: string, secondUserId: string) =>
  Boolean(
    await Block.exists({
      $or: [
        { blockerId: firstUserId, blockedId: secondUserId },
        { blockerId: secondUserId, blockedId: firstUserId },
      ],
    }),
  );

export const blockServices = {
  blockUser,
  unblockUser,
  getBlockedUsers,
};
