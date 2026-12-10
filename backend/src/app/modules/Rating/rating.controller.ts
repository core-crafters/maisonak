import { Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import httpStatus from "http-status";
import RatingService from "./rating.service";
import { IJwtPayload } from "../auth/auth.interface";


// 👉 Create a rating
const createRating = catchAsync(async (req: Request, res: Response) => {
  const result = await RatingService.createRating(req.user as IJwtPayload, req.body);
  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Rating created successfully',
    data: result,
  });
});
const createAppRating = catchAsync(async (req: Request, res: Response) => {
  const result = await RatingService.createAppRating(req.user.userId, req.body);
  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'App Rating created successfully',
    data: result,
  });
});



const getAppRating = catchAsync(async (req: Request, res: Response) => {
  const result = await RatingService.getAppRating(req.user as IJwtPayload, req.query);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'App rating fetched successfully',
    data: result,
  });
});
const receivedOrGaveRating = catchAsync(async (req: Request, res: Response) => {
  const result = await RatingService.receivedOrGaveRating(req.user.userId,req.params.serviceId, req.query.ratingType as string);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Service rating fetched successfully',
    data: result,
  });
});
const getUsersRatingById = catchAsync(async (req: Request, res: Response) => {
  const result = await RatingService.getUsersRatingById(req.params.userId, req.query);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'get all User overview fetched successfully',
    data: result,
  });
});
const getUsersRatingOverviewById = catchAsync(async (req: Request, res: Response) => {
  const result = await RatingService.getUsersRatingOverviewById(req.params.userId);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'get all User overview fetched successfully',
    data: result,
  });
});
const adminGetAllRating = catchAsync(async (req: Request, res: Response) => {
  const result = await RatingService.adminGetAllRating(req.query);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'get all rating fetched successfully',
    data: result,
  });
});



const RatingController = {
  createRating,
  createAppRating,
  getAppRating,
  receivedOrGaveRating,
  getUsersRatingById,
  getUsersRatingOverviewById,
  adminGetAllRating

 
}

export default RatingController