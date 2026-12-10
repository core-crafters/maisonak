import { Request, Response } from 'express';

import httpStatus from 'http-status';
import catchAsync from '../../../utils/catchAsync';
import { dashboardOverviewService } from './dashboardOverview.service';
import sendResponse from '../../../utils/sendResponse';

const getDashboardOverview = catchAsync(async (req: Request, res: Response) => {
    const year = new Date().getFullYear();


    const result = await dashboardOverviewService.getDashboardOverview(year);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'Dashboard overview fetched successfully',
        data: result,
    });
});

export const dashboardOverviewController = {
    getDashboardOverview,
};