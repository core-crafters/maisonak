import { Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import { guardServiceService } from "./guardService.service";
import sendResponse from "../../utils/sendResponse";
import httpStatus from "http-status";

const upsertGuardDutyService = catchAsync(async (req: Request, res: Response) => {
  console.log(req.user,"------------------");
  const result = await guardServiceService.upsertGuardDutyService(req.params.serviceId, req.user.userId, req.body.todayDate);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Guard Duty Service updated successfully',
    data: result,
  });
});
const getShiftDetails = catchAsync(async (req: Request, res: Response) => {

  const result = await guardServiceService.getShiftDetails( req.user.userId, req.params.serviceId);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Shift details retrieved successfully',
    data: result,
  });
});
const totalHourCount = catchAsync(async (req: Request, res: Response) => {

  const result = await guardServiceService.totalHourCount( req.user.userId);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'total hour count retrieved successfully',
    data: result,
  });
});

export const guardServiceController = { upsertGuardDutyService, getShiftDetails,totalHourCount }