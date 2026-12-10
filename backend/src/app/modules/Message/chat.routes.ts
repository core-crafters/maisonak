// chat.routes.ts
import { Router } from 'express';
import auth from '../../middleware/auth';
import { ChatController } from './chat.controller';
import { USER_ROLE } from '../user/user.constants';
import fileUpload from '../../middleware/fileUpload';
import parseData from '../../middleware/parseData';
const uploadChatDocument = fileUpload('./public/uploads/chatDocuments');

export const ChatRoutes = Router();
ChatRoutes.post('/upload-chat-document',
    auth(USER_ROLE.GUARD, USER_ROLE.CLIENT, USER_ROLE.ADMIN),
    uploadChatDocument.fields([
        { name: 'uploadChatDocument', maxCount: 5 },
    ]),
    ChatController.uploadChatDocument
)
    ;
ChatRoutes.post('/create-single-chat', auth( USER_ROLE.CLIENT,USER_ROLE.GUARD, USER_ROLE.ADMIN), ChatController.createSingleChat);
ChatRoutes.post('/create-support-chat', auth( USER_ROLE.CLIENT,USER_ROLE.GUARD, USER_ROLE.ADMIN), ChatController.createSupportChat);
ChatRoutes.post('/create-group-chat', auth( USER_ROLE.CLIENT), ChatController.createGroupChat);
ChatRoutes.get('/get-chat-list', auth(USER_ROLE.GUARD, USER_ROLE.CLIENT, USER_ROLE.ADMIN), ChatController.getUserChatList);
ChatRoutes.get('/:chatId/messages', auth(USER_ROLE.GUARD, USER_ROLE.CLIENT, USER_ROLE.ADMIN), ChatController.getChatMessages);

ChatRoutes.delete('/delete-single-message/:id', auth(USER_ROLE.GUARD, USER_ROLE.CLIENT), ChatController.deleteSingleMessage);
ChatRoutes.delete('/delete-message-both-side/:id', auth(USER_ROLE.GUARD, USER_ROLE.CLIENT), ChatController.deleteMessageBothSide);
ChatRoutes.delete('/delete-all-message', auth(USER_ROLE.GUARD, USER_ROLE.CLIENT), ChatController.deleteAllMessages);
