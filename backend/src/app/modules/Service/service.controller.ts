import { Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import httpStatus from "http-status";
import Service from "./service.model";
import { userHiringService } from "./service.service";
import AppError from "../../error/AppError";
import { IJwtPayload } from "../auth/auth.interface";
import { USER_ROLE } from "../user/user.constants";
import auth from "../../middleware/auth";
import { storeFile } from "../../utils/fileHelper";



const hireSingleGuard = catchAsync(async (req: Request, res: Response) => {

  const result = await userHiringService.hireSingleGuard(req.user.userId, req.body);

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Create a hiring successfully',
    data: result,
  });
});
const hireMultipleGuard = catchAsync(async (req: Request, res: Response) => {

  const result = await userHiringService.hireMultipleGuard(req.user.userId, req.body);

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'crete multiple hiring successfully',
    data: result,
  });
});
const getGuardProfileForHire = catchAsync(async (req: Request, res: Response) => {
  const { guardServiceType, guardId } = req.query
  if (!guardServiceType || !guardId) {
    throw new AppError(httpStatus.BAD_REQUEST, 'Guard service type and guard id is required')
  }


  const result = await userHiringService.getGuardProfileForHire(guardId as string, guardServiceType as string, req.user?.userId as string);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'guard profile fetched successfully',
    data: result,
  });
});
const guardConfirmation = catchAsync(async (req: Request, res: Response) => {

  const result = await userHiringService.guardConfirmation(req.params.serviceId, req.user.userId, req.query.type as string);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: `Admin Request ${req.query.type} `,
    data: result,
  });
});
const getServiceStatusWise = catchAsync(async (req: Request, res: Response) => {

  const result = await userHiringService.getServiceStatusWise(req.user as IJwtPayload, req.query);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: `Service get successfully`,
    data: result,
  });
});
const getServiceDetails = catchAsync(async (req: Request, res: Response) => {

  const result = await userHiringService.getServiceDetails(req.user as IJwtPayload, req.params.serviceId);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: `Service get successfully`,
    data: result,
  });
});
const guardJoinMultiBookingService = catchAsync(async (req: Request, res: Response) => {

  const result = await userHiringService.guardJoinMultiBookingService(req.user.userId, req.params.serviceId);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: `Guard joined multi booking service successfully`,
    data: result,
  });
});
const getMultiBookingGuardList = catchAsync(async (req: Request, res: Response) => {

  const result = await userHiringService.getMultiBookingGuardList(req.params.serviceId);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: `Multi booking guard list fetched successfully`,
    data: result,
  });
});
const completeServiceAndPayment = catchAsync(async (req: Request, res: Response) => {
  const result = await userHiringService.completeServiceAndPayment(req.user.userId, req.params.serviceId);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: `Service completed and payment processed successfully`,
    data: result,
  });
});
const adminApproveOrRejectGuestPayment = catchAsync(async (req: Request, res: Response) => {
  const result = await userHiringService.adminApproveOrRejectGuestPayment(req.params.id, req.body.isApproved);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: `Admin approved or rejected guest payment successfully`,
    data: result,
  });
});
const adminGetAllService = catchAsync(async (req: Request, res: Response) => {
  const result = await userHiringService.adminGetAllService(req.query);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: `Admin get all service successfully`,
    data: result,
  });
});
const startService = catchAsync(async (req: Request, res: Response) => {
  const result = await userHiringService.startService(req.user as IJwtPayload, req.params.serviceId);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: `Service started successfully`,
    data: result,
  });
});
const adminFetchKickOrLeaveList = catchAsync(async (req: Request, res: Response) => {
  const result = await userHiringService.adminFetchKickOrLeaveList(req.query);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: `Admin fetch kick or leave list successfully`,
    data: result,
  });
});
const guardGetMoneyFromServiceToWallet = catchAsync(async (req: Request, res: Response) => {
  const result = await userHiringService.guardGetMoneyFromServiceToWallet(req.user.userId, req.params.serviceId);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: `Admin fetch kick or leave list successfully`,
    data: result,
  });
});
const guardWorkDateList = catchAsync(async (req: Request, res: Response) => {
  const result = await userHiringService.guardWorkDateList(req.params.guardId);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: `work date fetch successfully`,
    data: result,
  });
});
const createServiceCategory = catchAsync(async (req: Request, res: Response) => {
  if (req?.file) {
    req.body.categoryIcon = storeFile('icons', req?.file?.filename);
  }else{
    throw new AppError(httpStatus.BAD_REQUEST, 'Icon is required')
  }

  const result = await userHiringService.createServiceCategory(req.body);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: `work date fetch successfully`,
    data: result,
  });
});
const updateServiceCategory = catchAsync(async (req: Request, res: Response) => {
  if (req?.file) {
    req.body.categoryIcon = storeFile('icons', req?.file?.filename);
  }

  const result = await userHiringService.updateServiceCategory(req.params.id, req.body);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: `work date fetch successfully`,
    data: result,
  });
});
const getAllServiceCategory = catchAsync(async (req: Request, res: Response) => {


  const result = await userHiringService.getAllServiceCategory(req?.user as IJwtPayload);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: `work date fetch successfully`,
    data: result,
  });
});

export const serviceController = {
  startService,
  hireSingleGuard,
  hireMultipleGuard,
  completeServiceAndPayment,
  getGuardProfileForHire,
  guardConfirmation,
  getServiceStatusWise,
  getServiceDetails,
  guardJoinMultiBookingService,
  getMultiBookingGuardList,
  adminApproveOrRejectGuestPayment,
  adminGetAllService,
  adminFetchKickOrLeaveList,
  guardGetMoneyFromServiceToWallet,
  guardWorkDateList,
  createServiceCategory,
  updateServiceCategory,
  getAllServiceCategory

}