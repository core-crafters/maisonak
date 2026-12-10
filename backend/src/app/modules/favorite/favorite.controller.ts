import { Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import httpStatus from "http-status";
import { favoriteService } from "./favorite.service";
const clientFetchAllFavoriteList = catchAsync(async (req: Request, res: Response) => {

    const result = await favoriteService.clientFetchAllFavoriteList(req.user.userId, req.query);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'Favorite list retrieved successfully',
        data: result,
    });
});
const toggleFavoriteUser = catchAsync(async (req: Request, res: Response) => {

    const result = await favoriteService.toggleFavoriteUser(req.user.userId, req.params.favoriteUserId);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'add or remove favorite user successfully',
        data: result,
    });
});


export const favoriteController = {
    clientFetchAllFavoriteList,
    toggleFavoriteUser
}