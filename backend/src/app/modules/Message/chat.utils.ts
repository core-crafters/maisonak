import { Types } from "mongoose";
import { Chat } from "./chat.model";

const openChat = async (chatId: string, userId: Types.ObjectId) => {
  await Chat.updateOne(
    { _id: chatId },
    {
      $set: {
        [`unseenMessageCount.${userId}`]: 0,
      },
    }
  );
};