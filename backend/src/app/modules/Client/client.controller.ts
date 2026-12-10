import { Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import httpStatus from "http-status";
import { clientService } from "./client.service";
const guardListForHire = catchAsync(async (req: Request, res: Response) => {
    const result = await clientService.guardListForHire(req.query, req.user?.userId);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: '',
        data: result,
    });
});
const getTopRatedGuards = catchAsync(async (req: Request, res: Response) => {

    const minRating = req.query.minRating ? Number(req.query.minRating) : 0;
    const page = req.query.page ? Number(req.query.page) : 1;
    const limit = req.query.limit ? Number(req.query.limit) : 10;
    const result = await clientService.getTopRatedGuards(minRating, page, limit, req.user?.userId);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: '',
        data: result,
    });
});

export const clientController = { guardListForHire, getTopRatedGuards }