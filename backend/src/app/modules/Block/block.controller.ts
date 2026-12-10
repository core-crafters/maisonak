import { Request, Response } from 'express';
import httpStatus from 'http-status';
import catchAsync from '../../utils/catchAsync';
import sendResponse from '../../utils/sendResponse';
import { emitBlockStatusChange } from '../../../socketIo';
import { blockServices } from './block.service';

const blockUser = catchAsync(async (req: Request, res: Response) => {
  const targetId = req.params.userId as string;
  await blockServices.blockUser(req.user.userId, targetId);
  await emitBlockStatusChange(req.user.userId, targetId);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'User blocked successfully',
    data: null,
  });
});

const unblockUser = catchAsync(async (req: Request, res: Response) => {
  const targetId = req.params.userId as string;
  await blockServices.unblockUser(req.user.userId, targetId);
  await emitBlockStatusChange(req.user.userId, targetId);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'User unblocked successfully',
    data: null,
  });
});

const getBlockedUsers = catchAsync(async (req: Request, res: Response) => {
  const result = await blockServices.getBlockedUsers(req.user.userId);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Blocked users fetched successfully',
    data: result,
  });
});

export const blockControllers = { blockUser, unblockUser, getBlockedUsers };
