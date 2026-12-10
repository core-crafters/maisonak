import { Request, Response } from "express";
import catchAsync from "../../../utils/catchAsync";
import sendResponse from "../../../utils/sendResponse";
import paymentService from "./payment.service";
import httpStatus from "http-status";
const createPaymentLink = catchAsync(async (req: Request, res: Response) => {
    const result = await paymentService.createPaymentLink(req.body.serviceId);
    sendResponse(res, {
        statusCode: httpStatus.CREATED,
        success: true,
        message: 'Payment link created successfully',
        data: result,
    });
});
const paymentForOrganization = catchAsync(async (req: Request, res: Response) => {
    const result = await paymentService.paymentForOrganization(req.user.userId);
    sendResponse(res, {
        statusCode: httpStatus.CREATED,
        success: true,
        message: 'Payment link created successfully',
        data: result,
    });
});
// const webhookForConfirmation = catchAsync(async (req: Request, res: Response) => {
//     const result = await paymentService.webhookForConfirmation(req.body.paymentId);
//     sendResponse(res, {
//         statusCode: httpStatus.CREATED,
//         success: true,
//         message: 'Payment confirmation received successfully',
//         data: result,
//     });
// });
const createMollieOnboardingLink = catchAsync(async (req: Request, res: Response) => {
    console.log(req.user.userId, "userID=======>");
    const result = await paymentService.createMollieOnboardingLink(req.user.userId);
    sendResponse(res, {
        statusCode: httpStatus.CREATED,
        success: true,
        message: 'Payment confirmation received successfully',
        data: result,
    });
});
const adminGetOrganizationPaymentData = catchAsync(async (req: Request, res: Response) => {

    const result = await paymentService.adminGetOrganizationPaymentData(req.query);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'Organization payment data fetched successfully',
        data: result,
    });
});
const paymentConfirmation = catchAsync(async (req: Request, res: Response) => {

    console.log(req.params, 'test data ')
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'Organization payment data fetched successfully',
        data: req.params,
    });
});
const clientSpendingHistory = catchAsync(async (req: Request, res: Response) => {

    const result = await paymentService.clientSpendingHistory(req.user.userId, req.query);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'client payment data fetched successfully',
        data: result,
    });
});
const guardEarningHistory = catchAsync(async (req: Request, res: Response) => {

    const result = await paymentService.guardEarningHistory(req.user.userId, req.query);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'guard payment data fetched successfully',
        data: result,
    });
});
const adminEarningHistory = catchAsync(async (req: Request, res: Response) => {

    const result = await paymentService.adminEarningHistory(req?.query as any);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'admin earning history data fetched successfully',
        data: result,
    });
});

export const PaymentController = {
    createPaymentLink,
    guardEarningHistory,
    clientSpendingHistory,
    paymentForOrganization,
    // webhookForConfirmation
    createMollieOnboardingLink,
    adminGetOrganizationPaymentData,
    paymentConfirmation,
    adminEarningHistory
};