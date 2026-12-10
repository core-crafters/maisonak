import { Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import httpStatus from "http-status";
import { leaveOrKickFromServiceService } from "./leaveOrKickFromService.service";
import { IJwtPayload } from "../auth/auth.interface";

const kickFromService = catchAsync(async (req: Request, res: Response) => {
    const result = await leaveOrKickFromServiceService.kickFromService(req.user as IJwtPayload, req.params.serviceId, req?.body);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'Kick from service successful',
        data: result,
    });
});
const leaveFromService = catchAsync(async (req: Request, res: Response) => {
    const result = await leaveOrKickFromServiceService.leaveFromService(req.user as IJwtPayload, req.params.serviceId, req?.body);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'Leave from service successful',
        data: result,
    });
});

export const leaveOrKickFromServiceController = { kickFromService, leaveFromService }