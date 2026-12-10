import { Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import { sosService } from "./sos.service";
import sendResponse from "../../utils/sendResponse";
import httpStatus from "http-status";
import { storeFile } from "../../utils/fileHelper";
import AppError from "../../error/AppError";


const adminCreateSOS = catchAsync(async (req: Request, res: Response) => {
    if (req?.file) {
        req.body.icon = storeFile('sos', req?.file?.filename);
    } else {
        throw new AppError(httpStatus.BAD_REQUEST, "Icon file is required");
    }
    const result = await sosService.adminCreateSOS(req.body);
    sendResponse(res, {
        statusCode: httpStatus.CREATED,
        success: true,
        message: 'Ad-hoc request type created successfully',
        data: result,
    });
});
const adminUpdateSOS = catchAsync(async (req: Request, res: Response) => {
    if (req?.file) {
        req.body.icon = storeFile('sos', req?.file?.filename);
    } 
    const result = await sosService.adminUpdateSOS( req.params?.sosId,req.body);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'Ad-hoc request type updated successfully',
        data: result,
    });
});
const getSOSList = catchAsync(async (req: Request, res: Response) => {
  
    const result = await sosService.getSOSList();
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'Ad-hoc request types retrieved successfully',
        data: result,
    });
});





//client create sos service

const createEmergencyService = catchAsync(async (req: Request, res: Response) => {
  
    const result = await sosService.createEmergencyService(req.user.userId, req.body);
    sendResponse(res, {
        statusCode: httpStatus.CREATED,
        success: true,
        message: 'Ad-hoc request created successfully',
        data: result,
    });
});
const guardFetchEmergencyService = catchAsync(async (req: Request, res: Response) => {
  
    const result = await sosService.guardFetchEmergencyService(req.user.userId, req.query);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'Ad-hoc requests fetched successfully',
        data: result,
    });
});
const clientFetchEmergencyService = catchAsync(async (req: Request, res: Response) => {
  
    const result = await sosService.clientFetchEmergencyService(req.user.userId, req.query);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'Ad-hoc requests fetched successfully',
        data: result,
    });
});
const adminFetchEmergencyService = catchAsync(async (req: Request, res: Response) => {
  
    const result = await sosService.adminFetchEmergencyService( req.query);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'Ad-hoc requests fetched successfully',
        data: result,
    });
});
const guardJoinEmergencyService = catchAsync(async (req: Request, res: Response) => {
  
    const result = await sosService.guardJoinEmergencyService(req.user.userId, req.params.serviceId);
    sendResponse(res, {
        statusCode: httpStatus.CREATED,
        success: true,
        message: 'Guard joined the ad-hoc request successfully',
        data: result,
    });
});

export const sosController = { adminCreateSOS,adminUpdateSOS,getSOSList,createEmergencyService,guardJoinEmergencyService,guardFetchEmergencyService,clientFetchEmergencyService,adminFetchEmergencyService }