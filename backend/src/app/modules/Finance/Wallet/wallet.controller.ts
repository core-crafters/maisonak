import { Request, Response } from "express";
import catchAsync from "../../../utils/catchAsync";
import sendResponse from "../../../utils/sendResponse";
import httpStatus from "http-status";
import { walletService } from "./wallet.service";


const walletCreate = catchAsync(async (req: Request, res: Response) => {
    const result = await walletService.walletCreate(req.user.userId)
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'Wallet created successfully',
        data: result,
    });
});
const getWalletWithBalance = catchAsync(async (req: Request, res: Response) => {
    const result = await walletService.getWalletWithBalance(req.user.userId)
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'get wallet with balance successfully',
        data: result,
    });
});
const getGuardTotalEarnings = catchAsync(async (req: Request, res: Response) => {
    const result = await walletService.getGuardTotalEarnings(req.user.userId)
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'get guard total earnings successfully',
        data: result,
    });
});
const withdraw = catchAsync(async (req: Request, res: Response) => {
    const result = await walletService.withdraw(req.user.userId, req.body.amount)
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'withdraw successfully',
        data: result,
    });
});
const adminFetchWithdrawalList = catchAsync(async (req: Request, res: Response) => {
    const result = await walletService.adminFetchWithdrawalList(req.query as any)
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'withdrawal list fetched successfully',
        data: result,
    });
});
const guardFetchWithdrawalList = catchAsync(async (req: Request, res: Response) => {
    const result = await walletService.guardFetchWithdrawalList(req.user.userId,req.query as any)
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'withdrawal list fetched successfully',
        data: result,
    });
});

export const WalletController = {
    walletCreate,
    getWalletWithBalance,
    getGuardTotalEarnings,
    withdraw,
    adminFetchWithdrawalList,
    guardFetchWithdrawalList
}