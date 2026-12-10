import { Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import httpStatus from "http-status";
import { guardService } from "./guard.service";

const serviceWithHourlyRate = catchAsync(async (req: Request, res: Response) => {

    const result = await guardService.serviceWithHourlyRate(req.user.userId);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'Guard services retrieved successfully',
        data: result,
    });
});
const updateGuardHourlyRates = catchAsync(async (req: Request, res: Response) => {

    const result = await guardService.updateGuardHourlyRates(req.user.userId, req.body.hourlyRates);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'Guard services retrieved successfully',
        data: result,
    });
});
const getGuardEarningDetails = catchAsync(async (req: Request, res: Response) => {

    const result = await guardService.getGuardEarningDetails(req.user.userId);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'Guard earing details retrieved successfully',
        data: result,
    });
});

export const guardController = { serviceWithHourlyRate,updateGuardHourlyRates ,getGuardEarningDetails}