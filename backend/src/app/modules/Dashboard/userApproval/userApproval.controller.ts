import { Request, Response } from "express";
import catchAsync from "../../../utils/catchAsync";
import sendResponse from "../../../utils/sendResponse";
import httpStatus from "http-status";
import { userApprovalService } from "./userApproval.service";
const getUserApprovalList = catchAsync(async (req: Request, res: Response) => {


    const result = await userApprovalService.getUserApprovalList(req.query);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'User Approval List retrieved successfully',
        data: result,
    });
});
const approveUser = catchAsync(async (req: Request, res: Response) => {
    const result = await userApprovalService.approveUser(req.params.userId);
    sendResponse(res, {
        statusCode: httpStatus.CREATED,
        success: true,
        message: 'User approved successfully',
        data: result,
    });
});
const rejectUser = catchAsync(async (req: Request, res: Response) => {
    const result = await userApprovalService.rejectUser(req.params.userId, req.body.reason);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'User rejected successfully',
        data: result,
    });
});
const getApprovedGuardList = catchAsync(async (req: Request, res: Response) => {
    const result = await userApprovalService.getApprovedGuardList(req.query);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'Approved Guard List retrieved successfully',
        data: result,
    });
});
const getApprovedClientList = catchAsync(async (req: Request, res: Response) => {
    const result = await userApprovalService.getApprovedClientList(req.query);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'Approved Client List retrieved successfully',
        data: result,
    });
});


export const userApprovalController = {
    getUserApprovalList,
    approveUser,
    rejectUser,
    getApprovedGuardList,
    getApprovedClientList

};