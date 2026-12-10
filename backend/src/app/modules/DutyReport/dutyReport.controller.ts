import { Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import { storeFiles } from "../../utils/fileHelper";
import sendResponse from "../../utils/sendResponse";
import httpStatus from "http-status";
import { dutyReportService } from "./dutyReport.service";
import { IJwtPayload } from "../auth/auth.interface";

const createDutyReport = catchAsync(async (req: Request, res: Response) => {
    if (req.files && Object.keys(req?.files).length > 0) {
        try {
            // Use storeFiles to process all uploaded files
            const filePaths = storeFiles(
                'dutyReport',
                req.files as { [fieldName: string]: Express.Multer.File[] },
            );

            if (filePaths.images && filePaths.images.length > 0) {
                req.body.images = filePaths.images;
            }



        } catch (error: any) {
            console.error('Error processing files:', error.message);
            return sendResponse(res, {
                statusCode: httpStatus.BAD_REQUEST,
                success: false,
                message: 'Failed to process uploaded files',
                data: null,
            });
        }
    }
    const result = await dutyReportService.createDutyReport(req.user.userId, req.params.serviceId, req.body);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'profile complete status retrieved successfully',
        data: result,
    });
});

const getDutyReportByServiceId = catchAsync(async (req: Request, res: Response) => {
    const result = await dutyReportService.getDutyReportByServiceId(req.user as IJwtPayload,req.params.serviceId,req.query);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'duty report retrieved successfully',
        data: result,
    });
});

export const dutyReportController = {
    createDutyReport,
    getDutyReportByServiceId,
};