import { Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import httpStatus from "http-status";
import { openaiService } from "./openai.service";
const professionalTextGeneration = catchAsync(async (req: Request, res: Response) => {


    const result = await openaiService.professionalTextGeneration(req.body.text);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'Professional text generated successfully',
        data: result,
    });
});

export const openaiController = {
    professionalTextGeneration,
};