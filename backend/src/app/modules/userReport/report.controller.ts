import catchAsync from '../../utils/catchAsync';
import { Request, Response } from 'express';
import sendResponse from '../../utils/sendResponse';
import httpStatus from 'http-status';
import { reportServices } from './report.service';

// Create a report
const createReport = catchAsync(async (req: Request, res: Response) => {
  const reporterId = req.user.userId; // authenticated user
  const data = { ...req.body, reporterId };

  const result = await reportServices.createReport(data);

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Report created successfully',
    data: result,
  });
});

const createContentReport = catchAsync(async (req: Request, res: Response) => {
  const result = await reportServices.createContentReport({
    ...req.body,
    reporterId: req.user.userId,
  });

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Content report created successfully',
    data: result,
  });
});

// Get reports
const adminGetReports = catchAsync(async (req: Request, res: Response) => {

  const result = await reportServices.adminGetReports(req.query);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Reports fetched successfully',
    data: result,
  });
});
const updateReport = catchAsync(async (req: Request, res: Response) => {

  const result = await reportServices.updateReport(req.params.reportId);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Report updated successfully',
    data: result,
  });
});

const moderateReport = catchAsync(async (req: Request, res: Response) => {
  const result = await reportServices.moderateReport(
    req.params.reportId,
    req.body.action,
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Moderation action completed successfully',
    data: result,
  });
});

export const reportControllers = {
  createReport,
  createContentReport,
  updateReport,
  moderateReport,
  adminGetReports,
};
