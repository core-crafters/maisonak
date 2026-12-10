
import mongoose, { Types } from 'mongoose';
import QueryBuilder from '../../builder/QueryBuilder';
import AppError from '../../error/AppError';
import { Chat, Message } from './chat.model';
import { User } from '../user/user.models';
import { IJwtPayload } from '../auth/auth.interface';
import httpStatus from 'http-status';
import { USER_ROLE } from '../user/user.constants';
import { IChat, ICreateGroupPayload } from './chat.interface';
import { isUserOnline } from '../../utils/isUserOnline';
import { connectedUsers, deleteMessageConfirmation, getIO } from '../../../socketIo';
import { getAdminId } from '../../db/adminStore';
import Service from '../Service/service.model';
import { Block } from '../Block/block.model';
import { getBlockState } from '../Block/block.service';




// const createSingleChat = async (
//   userData: IJwtPayload,
//   targetId: string
// ) => {
//   const userId = userData.userId;

//   if (!mongoose.Types.ObjectId.isValid(targetId)) {
//     throw new AppError(httpStatus.BAD_REQUEST, "Invalid target user id");
//   }

//   if (userId === targetId) {
//     throw new AppError(httpStatus.BAD_REQUEST, "Cannot chat with yourself");
//   }
//    console.log(userId, targetId, "userId and targetId in createSingleChat");
//   // 1️⃣ Existing chat check
//   const existingChat = await Chat.findOne({
//     isGroupChat: false,
//     participants: { $all: [userId, targetId] },
//   }).populate({
//     path: "participants",
//     select: "fullName profileImage",
//   })

//   if (existingChat) {
//     const otherUser = existingChat.participants.find(
//       (p: any) => p._id.toString() !== userId.toString()
//     );
//     console.log(otherUser, "otherUser existing chat");
//     return {
//       chatId: existingChat._id.toString(),

//       userId: otherUser?._id?.toString() || null,
//       fullName: (otherUser as any)?.fullName || "",
//       profileImage: (otherUser as any)?.profileImage || "",

//       isGroupChat: false,
//       lastMessage: existingChat.lastMessage || null,
//       unreadCount: 0,

//       isOnline: otherUser
//         ? isUserOnline(otherUser._id.toString())
//         : false,

//       updatedAt: existingChat.updatedAt,
//       createdAt: existingChat.createdAt,
//     };
//   }
//   const participants = [userId, targetId];

//   // 2️⃣ Create chat
//   const createdChat = await Chat.create({
//     participants: participants,
//     isGroupChat: false,
//     isVisibleFor: participants,
//     unseenMessageCount: {
//       [userId]: 0,
//       [targetId]: 0,
//     },
//   });

//   // 3️⃣ Populate after create
//   const chat = await Chat.findById(createdChat._id).populate({
//     path: "participants",
//     select: "fullName profileImage",
//   });

//   if (!chat) {
//     throw new AppError(httpStatus.INTERNAL_SERVER_ERROR, "Chat not found after create");
//   }

//   const otherUser = chat.participants.find(
//     (p: any) => p._id.toString() !== userId.toString()
//   );

//   const data = {
//     chatId: chat._id.toString(),

//     userId: otherUser?._id?.toString() || null,
//     fullName: (otherUser as any)?.fullName || "",
//     profileImage: (otherUser as any)?.profileImage || "",

//     isGroupChat: false,
//     lastMessage: null,
//     unreadCount: 0,
//     isOnline: otherUser
//       ? isUserOnline(otherUser._id.toString())
//       : false,

//     updatedAt: chat.updatedAt,
//     createdAt: chat.createdAt,
//   };
//   const io = getIO();
//   participants.forEach((pid) => {
//     const pidStr = pid.toString();
//     // if (pidStr === userId) return;
//     const sockets = connectedUsers.get(pidStr)?.socketIDs;
//     console.log(sockets, "sockets to emit chatListUpdate", connectedUsers);
//     if (!sockets) return;

//     sockets.forEach((sid) => {
//       io.to(sid).emit("newChatListUpdate", data);

//     });
//   });



//   return data;
// };


const createSingleChat = async (
  userData: IJwtPayload,
  targetId: string,
) => {
  const userId = userData.userId;

  if (!mongoose.Types.ObjectId.isValid(targetId)) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "Invalid target user id",
    );
  }

  if (userId === targetId) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "Cannot chat with yourself",
    );
  }

  const participants = [userId, targetId];

  // Always generate same key
  const chatKey = [...participants].sort().join("_");

  const chat = await Chat.findOneAndUpdate(
    {
      chatKey,
    },
    {
      $setOnInsert: {
        chatKey,
        participants,
        isGroupChat: false,
        isVisibleFor: participants,
        unseenMessageCount: {
          [userId]: 0,
          [targetId]: 0,
        },
      },
    },
    {
      new: true,
      upsert: true,
    },
  ).populate({
    path: "participants",
    select: "fullName profileImage",
  });

  if (!chat) {
    throw new AppError(
      httpStatus.INTERNAL_SERVER_ERROR,
      "Failed to create chat",
    );
  }

  const otherUser = (chat.participants as any[]).find(
    (p) => p._id.toString() !== userId,
  );
  const blockState = otherUser
    ? await getBlockState(userId, otherUser._id.toString())
    : { isBlockedByMe: false, isBlockedByOther: false };

  const data = {
    chatId: chat._id.toString(),

    userId: otherUser?._id.toString() || null,
    fullName: otherUser?.fullName || "",
    profileImage: otherUser?.profileImage || "",

    isGroupChat: false,
    ...blockState,
    lastMessage: chat.lastMessage || null,
    unreadCount: 0,

    isOnline: otherUser
      ? isUserOnline(otherUser._id.toString())
      : false,

    updatedAt: chat.updatedAt,
    createdAt: chat.createdAt,
  };

  const io = getIO();

  participants.forEach((pid) => {
    const sockets = connectedUsers.get(pid.toString())?.socketIDs;

    if (!sockets) return;

    sockets.forEach((sid) => {
      io.to(sid).emit("newChatListUpdate", data);
    });
  });

  return data;
};



const createSupportChat = async (
  userData: IJwtPayload
) => {
  const userId = userData.userId;
  const targetId = getAdminId();
  if (!targetId) {
    throw new AppError(httpStatus.INTERNAL_SERVER_ERROR, "Admin user not found");
  }
  if (!mongoose.Types.ObjectId.isValid(targetId)) {
    throw new AppError(httpStatus.BAD_REQUEST, "Invalid target user id");
  }

  if (userId === targetId) {
    throw new AppError(httpStatus.BAD_REQUEST, "Cannot chat with yourself");
  }

  // 1️⃣ Existing chat check
  const existingChat = await Chat.findOne({
    isGroupChat: false,
    participants: { $all: [userId, targetId] },
  }).populate({
    path: "participants",
    select: "fullName profileImage",
  })

  if (existingChat) {
    const otherUser = existingChat.participants.find(
      (p: any) => p._id.toString() !== userId.toString()
    );

    return {
      chatId: existingChat._id.toString(),

      userId: otherUser?._id?.toString() || null,
      fullName: (otherUser as any)?.fullName || "",
      profileImage: (otherUser as any)?.profileImage || "",

      isGroupChat: false,
      lastMessage: existingChat.lastMessage || null,
      unreadCount: 0,

      isOnline: otherUser
        ? isUserOnline(otherUser._id.toString())
        : false,

      updatedAt: existingChat.updatedAt,
      createdAt: existingChat.createdAt,
    };
  }
  const participants = [userId, targetId];

  // 2️⃣ Create chat
  const createdChat = await Chat.create({
    participants: participants,
    isGroupChat: false,
    isVisibleFor: participants,
    unseenMessageCount: {
      [userId]: 0,
      [targetId]: 0,
    },
  });

  // 3️⃣ Populate after create
  const chat = await Chat.findById(createdChat._id).populate({
    path: "participants",
    select: "fullName profileImage",
  });

  if (!chat) {
    throw new AppError(httpStatus.INTERNAL_SERVER_ERROR, "Chat not found after create");
  }

  const otherUser = chat.participants.find(
    (p: any) => p._id.toString() !== userId.toString()
  );

  const data = {
    chatId: chat._id.toString(),

    userId: otherUser?._id?.toString() || null,
    fullName: (otherUser as any)?.fullName || "",
    profileImage: (otherUser as any)?.profileImage || "",

    isGroupChat: false,
    lastMessage: null,
    unreadCount: 0,
    isOnline: otherUser
      ? isUserOnline(otherUser._id.toString())
      : false,

    updatedAt: chat.updatedAt,
    createdAt: chat.createdAt,
  };
  const io = getIO();
  participants.forEach((pid) => {
    const pidStr = pid.toString();
    // if (pidStr === userId) return;
    const sockets = connectedUsers.get(pidStr)?.socketIDs;
    console.log(sockets, "sockets to emit chatListUpdate", connectedUsers);
    if (!sockets) return;

    sockets.forEach((sid) => {
      io.to(sid).emit("newChatListUpdate", data);

    });
  });



  return data;
};


const createGroupChat = async (
  creatorId: string,
  payload: ICreateGroupPayload
) => {
  const { groupName, serviceId } = payload;

  // check chat 
  const chatCheck = await Chat.findOne({ isGroupChat: true, serviceId: serviceId });
  if (chatCheck) {
    throw new AppError(httpStatus.BAD_REQUEST, "Group chat already exists for this service");
  }
  // const creatorId = userData.userId;
  const serviceCheck = await Service.findById(serviceId);
  if (!serviceCheck) {
    throw new AppError(httpStatus.NOT_FOUND, "Service not found");
  } else if (serviceCheck.isMultiBooking === false) {
    throw new AppError(httpStatus.BAD_REQUEST, "Group chat cannot be created for non multi-booking service");
  }
  const participantIds = serviceCheck.guardId;
  if (!groupName || groupName.trim() === "") {
    throw new AppError(httpStatus.BAD_REQUEST, "Group name is required");
  }

  // Ensure creator is included
  const allParticipants = Array.from(new Set([...participantIds, creatorId]));

  // Validate ObjectIds
  for (const pid of allParticipants) {
    if (!mongoose.Types.ObjectId.isValid(pid)) {
      throw new AppError(httpStatus.BAD_REQUEST, `Invalid user id: ${pid}`);
    }
  }

  if (allParticipants.length < 2) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "Group chat must have at least 2 participants"
    );
  }

  // =====================
  // Create group chat
  // =====================
  const groupChat = await Chat.create({
    participants: allParticipants,
    isGroupChat: true,
    groupName: groupName.trim(),
    groupPhoto: "",
    serviceId: serviceId,
    isVisibleFor: allParticipants,
    groupEditPermission: [creatorId], // creator is admin by default
    unseenMessageCount: allParticipants.reduce((acc, pid: any) => {
      acc[pid] = 0;
      return acc;
    }, {} as Record<string, number>),
  });
  // 3️⃣ Populate after create
  const chat = await Chat.findById(groupChat._id).populate({
    path: "participants",
    select: "fullName profileImage",
  });

  if (!chat) {
    throw new AppError(httpStatus.INTERNAL_SERVER_ERROR, "Chat not found after create");
  }

  serviceCheck.groupChatId = groupChat._id;
  await serviceCheck.save();

  // const otherUser = chat.participants.find(
  //   (p: any) => p._id.toString() !== userId.toString()
  // );

  const data = {
    chatId: chat._id.toString(),

    userId: null,
    fullName: chat?.groupName || "",
    profileImage: chat?.groupPhoto || "",

    isGroupChat: true,
    lastMessage: null,
    unreadCount: 0,
    isOnline: true,

    updatedAt: chat.updatedAt,
    createdAt: chat.createdAt,
  };
  const io = getIO();
  allParticipants.forEach((pid) => {
    const pidStr = pid.toString();
    // if (pidStr === userId) return;
    const sockets = connectedUsers.get(pidStr)?.socketIDs;
    if (!sockets) return;

    sockets.forEach((sid) => {
      io.to(sid).emit("newChatListUpdate", data);

    });
  });

  return groupChat;
};


// const getUserChatList = async (
//   userData: IJwtPayload,
//   allQuery: Record<string, unknown>
// ) => {
//   const userId = new mongoose.Types.ObjectId(userData.userId);
//   const { ...query } = allQuery;

//   // Base chat query
//   const chatQuery = Chat.find({
//     participants: userId,
//     isVisibleFor: userId,
//   })
//     .populate({
//       path: "participants",
//       select: "fullName profileImage",
//     })
//     .sort({ updatedAt: -1 });

//   // pagination, filtering, sorting
//   const queryBuilder = new QueryBuilder(chatQuery, query)
//     .filter()
//     .paginate()
//     .sort();

//   const [chats, meta] = await Promise.all([
//     queryBuilder.modelQuery.lean(),
//     queryBuilder.countTotal(),
//   ]);

//   const formattedChats = chats.map((chat: any) => {
//     // for single chat, find the other user
//     const otherUser = chat.isGroupChat
//       ? null
//       : chat.participants.find(
//         (p: any) => p._id.toString() !== userId.toString()
//       );

//     const unreadCount =
//       chat.unseenMessageCount?.[userId.toString()] || 0;

//     return {
//       _id: chat._id.toString(),

//       // single chat fields
//       userId: otherUser?._id?.toString() || null,
//       fullName: chat.isGroupChat
//         ? chat.groupName || "Group"
//         : otherUser?.fullName || "",
//       profileImage: chat.isGroupChat
//         ? chat.groupPhoto || ""
//         : otherUser?.profileImage || "",

//       // common fields
//       isGroupChat: chat.isGroupChat,
//       lastMessage: chat.lastMessage || null,
//       unreadCount,
//       isOnline: otherUser
//         ? isUserOnline(otherUser._id.toString())
//         : false,

//       updatedAt: chat.updatedAt,
//       createdAt: chat.createdAt,
//     };
//   });

//   return { meta, chats: formattedChats };
// };

const getUserChatList = async (
  userData: IJwtPayload,
  allQuery: Record<string, any>
) => {
  const userId = new mongoose.Types.ObjectId(userData.userId);
  const { searchTerm, ...query } = allQuery;

  // Base chat query
  const chatQuery = Chat.find({
    participants: userId,
    isVisibleFor: userId,
  }).populate({
    path: "participants",
    select: "fullName profileImage",
  });

  // pagination, filtering, sorting
  const queryBuilder = new QueryBuilder(chatQuery, query)
    .filter()
    .paginate()
    .sort();

  let [chats, meta] = await Promise.all([
    queryBuilder.modelQuery.lean(),
    queryBuilder.countTotal(),
  ]);

  const otherUserIds = chats
    .filter((chat: any) => !chat.isGroupChat)
    .flatMap((chat: any) => chat.participants)
    .map((participant: any) => participant._id.toString())
    .filter((participantId: string) => participantId !== userId.toString());

  const [blockedByMeRows, blockedByOtherRows] = await Promise.all([
    Block.find({ blockerId: userId, blockedId: { $in: otherUserIds } })
      .select('blockedId')
      .lean(),
    Block.find({ blockerId: { $in: otherUserIds }, blockedId: userId })
      .select('blockerId')
      .lean(),
  ]);
  const blockedByMe = new Set(blockedByMeRows.map((row) => row.blockedId.toString()));
  const blockedByOther = new Set(blockedByOtherRows.map((row) => row.blockerId.toString()));

  // Search filter after populate
  if (searchTerm) {
    const lowerSearch = searchTerm.toLowerCase();
    chats = chats.filter((chat: any) => {
      if (chat.isGroupChat) {
        return chat.groupName?.toLowerCase().includes(lowerSearch);
      } else {
        const otherUser = chat.participants.find(
          (p: any) => p._id.toString() !== userId.toString()
        );
        return otherUser?.fullName.toLowerCase().includes(lowerSearch);
      }
    });
    // update meta total after filtering
    meta.total = chats.length;
  }

  const formattedChats = chats.map((chat: any) => {
    const otherUser = chat.isGroupChat
      ? null
      : chat.participants.find(
          (p: any) => p._id.toString() !== userId.toString()
        );

    const unreadCount = chat.unseenMessageCount?.[userId.toString()] || 0;

    return {
      _id: chat._id.toString(),
      userId: otherUser?._id?.toString() || null,
      fullName: chat.isGroupChat
        ? chat.groupName || "Group"
        : otherUser?.fullName || "",
      profileImage: chat.isGroupChat
        ? chat.groupPhoto || ""
        : otherUser?.profileImage || "",
      isGroupChat: chat.isGroupChat,
      isBlockedByMe: otherUser ? blockedByMe.has(otherUser._id.toString()) : false,
      isBlockedByOther: otherUser ? blockedByOther.has(otherUser._id.toString()) : false,
      lastMessage: chat.lastMessage || null,
      unreadCount,
      isOnline: otherUser
        ? isUserOnline(otherUser._id.toString())
        : false,
      updatedAt: chat.updatedAt,
      createdAt: chat.createdAt,
    };
  });

  return { meta, chats: formattedChats };
};


const getMessages = async (chatId: string, userId: Types.ObjectId, limit: number, cursor?: string
) => {
  const filter: any = {
    chatId: new Types.ObjectId(chatId),
    deletedForUser: { $ne: userId },
  };

  if (cursor) {
    filter.createdAt = { $lt: new Date(cursor) };
  }

  const messages = await Message.find(filter)
    .sort({ createdAt: -1 })
    .limit(limit + 1)
    .populate('sender', 'fullName profileImage')
    .lean();

  const hasMore = messages.length > limit;
  if (hasMore) messages.pop();

  return {
    messages: messages.reverse(), // old → new
    nextCursor: hasMore ? messages[0].createdAt : null,
  };
};
const deleteSingleMessage = async (userData: IJwtPayload, messageId: string) => {
  const message = await Message.findById(messageId).populate('chatId');

  if (userData.role == USER_ROLE.CLIENT && userData.userId !== (message?.chatId as any).vendor.toString()) {
    throw new AppError(httpStatus.FORBIDDEN, "You are not authorized to delete this message");
  } else if (userData.role == USER_ROLE.GUARD && userData.userId !== (message?.chatId as any).user.toString()) {
    throw new AppError(httpStatus.FORBIDDEN, "You are not authorized to delete this message");
  }
  if (!message) {
    throw new AppError(httpStatus.NOT_FOUND, "Message not found");
  }
  if (userData.role === USER_ROLE.CLIENT) {
    message.deletedForVendor = true;
  } else {
    message.deletedForUser = true;
  }
  await message.save();
  return message
}
const deleteMessageBothSide = async (userData: IJwtPayload, messageId: string) => {
  const message = await Message.findById(messageId).populate('chatId');

  if (userData.role == USER_ROLE.CLIENT && userData.userId !== (message?.chatId as any).vendor.toString()) {
    throw new AppError(httpStatus.FORBIDDEN, "You are not authorized to delete this message");
  } else if (userData.role == USER_ROLE.GUARD && userData.userId !== (message?.chatId as any).user.toString()) {
    throw new AppError(httpStatus.FORBIDDEN, "You are not authorized to delete this message");
  }
  if (!message) {
    throw new AppError(httpStatus.NOT_FOUND, "Message not found");
  }
  message.deletedForVendor = true;
  message.deletedForUser = true;
  await message.save();
  const confirmationObject = userData.role === USER_ROLE.CLIENT ? { targetId: (message?.chatId as any).user.toString(), senderId: (message?.chatId as any).vendor.toString() } : { targetId: (message?.chatId as any).vendor.toString(), senderId: (message?.chatId as any).user.toString() };
  await deleteMessageConfirmation({ ...confirmationObject, chatId: (message?.chatId as any)._id.toString(), messageId: message._id.toString() });
  return message
}
const deleteAllMessages = async (
  userData: IJwtPayload,
  targetId: string
) => {
  if (!targetId) throw new AppError(400, "Target user id is required");

  let chat: IChat | null | any = null;

  if (userData.role === USER_ROLE.GUARD) {
    // Fetch chat for this user + target vendor
    chat = await Chat.findOne({ user: userData.userId, vendor: targetId });
    if (!chat) {
      throw new AppError(404, "Chat not found");
    }
  } else if (userData.role === USER_ROLE.CLIENT) {
    // Fetch chat for this vendor + target user
    chat = await Chat.findOne({ vendor: userData.userId, user: targetId });
    if (!chat) {
      throw new AppError(404, "Chat not found");
    }
  }

  if (!chat) throw new AppError(404, "Chat not found");

  // Bulk update all messages in this chat
  const updateData =
    userData.role === USER_ROLE.GUARD
      ? { deletedForUser: true }
      : { deletedForVendor: true };

  await Message.updateMany({ chatId: chat._id }, updateData);

  // Update chat status
  if (userData.role === USER_ROLE.GUARD) {
    chat.hasUserChat = false;
  } else {
    chat.hasVendorChat = false;
  }

  await chat.save();

  return { message: "All messages deleted successfully" };
};

export const ChatService = {
  createSingleChat,
  createSupportChat,
  createGroupChat,
  getUserChatList,
  getMessages,
  deleteSingleMessage,
  deleteAllMessages,
  deleteMessageBothSide
};
