import { Request, Response } from 'express';
import { cancelService } from './cancellation.service';
import catchAsync from '../../utils/catchAsync';
import sendResponse from '../../utils/sendResponse';
import httpStatus from 'http-status';



const clientCancelService = catchAsync(async (req: Request, res: Response) => {

    const { serviceId } = req.params;
    const userId = req.user.userId;
    const role = req.user.role;

    const result = await cancelService.clientCancelService(serviceId, userId, role);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'Service cancelled successfully',
        data: result,
    });
});
const removeServiceByClient = catchAsync(async (req: Request, res: Response) => {

    const { serviceId } = req.params;
    const clientId = req.user.userId;


    const result = await cancelService.removeServiceByClient(serviceId, clientId);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'Service removed successfully',
        data: result,
    });
});

export const cancellationController = {
    clientCancelService,
    removeServiceByClient
}