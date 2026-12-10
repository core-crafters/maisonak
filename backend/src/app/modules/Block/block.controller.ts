import { Request, Response } from 'express';
import httpStatus from 'http-status';
import catchAsync from '../../utils/catchAsync';
import sendResponse from '../../utils/sendResponse';
import { blockServices } from './block.service';

const blockUser = catchAsync(async (req: Request, res: Response) => {
  await blockServices.blockUser(req.user.userId, req.params.userId);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'User blocked successfully',
    data: null,
  });
});

const unblockUser = catchAsync(async (req: Request, res: Response) => {
  await blockServices.unblockUser(req.user.userId, req.params.userId);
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
