// chat.controller.ts
import { Request, Response } from 'express';
import { ChatService } from './chat.service';
import catchAsync from '../../utils/catchAsync';
import sendResponse from '../../utils/sendResponse';
import httpStatus from 'http-status';
import { IJwtPayload } from '../auth/auth.interface';
import { storeFiles } from '../../utils/fileHelper';
import AppError from '../../error/AppError';



const uploadChatDocument = catchAsync(async (req: Request, res: Response) => {

    if (req.files && Object.keys(req?.files).length > 0) {
        try {
            // Use storeFiles to process all uploaded files
            const filePaths = storeFiles(
                'chatDocuments',
                req.files as { [fieldName: string]: Express.Multer.File[] },
            );
            console.log(filePaths, "file path")
            // Set image (single file)
            if (filePaths.uploadChatDocument && filePaths.uploadChatDocument.length > 0) {
                req.body.documents = filePaths.uploadChatDocument; // Assign first image
            }
        } catch (error: any) {
            console.error('Error processing files:', error.message);
            return sendResponse(res, {
                statusCode: httpStatus.BAD_REQUEST,
                success: false,
                message: 'Failed to process uploaded files',
                data: null,
            });
        }
    } else {
        throw new AppError(httpStatus.BAD_REQUEST, 'Please upload at least one document');
    }

    sendResponse(res, {
        statusCode: httpStatus.CREATED,
        success: true,
        message: 'chat document uploaded successfully',
        data: { documents: req.body.documents, chatType: 'file' },
    });
}
)
const createSingleChat = catchAsync(
    async (req: Request, res: Response) => {
        const chat = await ChatService.createSingleChat(
            req.user as IJwtPayload,
            req.body.targetId
        );
        sendResponse(res, {
            statusCode: httpStatus.CREATED,
            success: true,
            message: 'create single chat successfully',
            data: chat,
        });
    }
)
const createSupportChat = catchAsync(
    async (req: Request, res: Response) => {
        const chat = await ChatService.createSupportChat(req.user as IJwtPayload);
        sendResponse(res, {
            statusCode: httpStatus.CREATED,
            success: true,
            message: 'create support chat successfully',
            data: chat,
        });
    }
)
const createGroupChat = catchAsync(
    async (req: Request, res: Response) => {
        const chat = await ChatService.createGroupChat(
            req.user.userId,
            req.body,
        );
        sendResponse(res, {
            statusCode: httpStatus.CREATED,
            success: true,
            message: 'create group chat successfully',
            data: chat,
        });
    }
)



const getUserChatList = catchAsync(
    async (req: Request, res: Response) => {

        const chats = await ChatService.getUserChatList(req.user as IJwtPayload, req.query);
        sendResponse(res, {
            statusCode: httpStatus.CREATED,
            success: true,
            message: 'get chat list successfully',
            data: chats,
        });
    }
);

const getChatMessages = catchAsync(
    async (req: Request, res: Response) => {
        const { chatId } = req.params;
        const userId = req.user.userId;
        const limit = Number(req.query.limit) || 20;
        const cursor = req.query.cursor as string | undefined;
        const msgs = await ChatService.getMessages(chatId, userId, limit, cursor);
        sendResponse(res, {
            statusCode: httpStatus.CREATED,
            success: true,
            message: 'get chat message successfully',
            data: msgs,
        });
    }
);
const deleteSingleMessage = catchAsync(
    async (req: Request, res: Response) => {
        const msgs = await ChatService.deleteSingleMessage(req.user as IJwtPayload, req.params.id);
        sendResponse(res, {
            statusCode: httpStatus.OK,
            success: true,
            message: 'Delete single message successfully',
            data: msgs,
        });
    }
);
const deleteMessageBothSide = catchAsync(
    async (req: Request, res: Response) => {
        const msgs = await ChatService.deleteMessageBothSide(req.user as IJwtPayload, req.params.id);
        sendResponse(res, {
            statusCode: httpStatus.OK,
            success: true,
            message: 'Delete  message both side successfully',
            data: msgs,
        });
    }
);
const deleteAllMessages = catchAsync(
    async (req: Request, res: Response) => {
        const msgs = await ChatService.deleteAllMessages(req.user as IJwtPayload, req.body.targetId);
        sendResponse(res, {
            statusCode: httpStatus.OK,
            success: true,
            message: 'Delete all messages successfully',
            data: msgs,
        });
    }
);

export const ChatController = { createSingleChat,createSupportChat, createGroupChat, getUserChatList, getChatMessages, uploadChatDocument, deleteSingleMessage, deleteAllMessages, deleteMessageBothSide };

