import { Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import { adminService } from "./admin.service";
import httpStatus from "http-status";
import { IJwtPayload } from "../auth/auth.interface";

const blockedUser = catchAsync(async (req: Request, res: Response) => {
  const result = await adminService.blockedUser(req.user as IJwtPayload, req.params.id);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: `User ${result.status ? 'blocked' : 'unBlocked'} successfully`,
    data: result.user,
  });
});
const deleteUser = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await adminService.deleteUser(req.user as IJwtPayload, id);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: `user deleted successfully`,
    data: result,
  });
});
const createNewAdmin = catchAsync(async (req: Request, res: Response) => {

  const result = await adminService.createNewAdmin(req.body);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: `Created successfully`,
    data: result,
  });
});
const getAdminLists = catchAsync(async (req: Request, res: Response) => {

  const result = await adminService.getAdminLists(req.query);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: `Fetched all admin lists successfully`,
    data: result,
  });
});
const getAdminCommission = catchAsync(async (req: Request, res: Response) => {

  const result = await adminService.getAdminCommission();

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: `Fetched all admin commission successfully`,
    data: result,
  });
});
const updateAdminCommission = catchAsync(async (req: Request, res: Response) => {

  const result = await adminService.updateAdminCommission(req.user.userId, req.body.adminCommitionPercentage);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: `Admin commission updated successfully`,
    data: result,
  });
});
export const adminController = {
  blockedUser,
  deleteUser,
  createNewAdmin,
  getAdminLists,
  getAdminCommission,
  updateAdminCommission,
};