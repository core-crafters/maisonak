import { Server, Socket } from "socket.io";
import mongoose from "mongoose";
import httpStatus from "http-status";
import AppError from "./app/error/AppError";
import { verifyToken } from "./app/utils/tokenManage";
import config from "./app/config";
import { IJwtPayload } from "./app/modules/auth/auth.interface";
import { Chat, Message } from "./app/modules/Message/chat.model";
import { INotification } from "./app/modules/notifications/notifications.interface";
import Notification from "./app/modules/notifications/notifications.model";
import firebaseAdmin from "./app/utils/firebase";
import { User } from "./app/modules/user/user.models";
import {
  blockServices,
  getBlockState,
  isBlockedEitherWay,
} from "./app/modules/Block/block.service";
import { USER_ROLE } from "./app/modules/user/user.constants";
import { maskObjectionableContent } from "./app/utils/contentFilter";

const isValidId = (id: string) => mongoose.Types.ObjectId.isValid(id);

// =====================
// Connected users store
// =====================
interface ConnectedUser {
  socketIDs: Set<string>; // multiple devices support
  role?: string;
}
declare module 'socket.io' {
  interface Socket {
    user: {
      userId: string;
      role: string;
      fullName: string;
      email: string;
      phone?: string;
      isPhoneVerify?: boolean;
      iat?: number;
      exp?: number;
    };
  }
}

export const connectedUsers = new Map<string, ConnectedUser>();
const socketUserMap = new Map<string, string>();
const openChats = new Map<string, boolean>();

let io: Server;
export const getIO = () => {
  if (!io) throw new Error("Socket.IO not initialized");
  return io;
};

export default function initSocket(ioInstance: Server) {
  io = ioInstance;
  console.log("Socket.IO initialized======");
  // =====================
  // Auth middleware
  // =====================
  io.use(async (socket: Socket, next) => {
    try {
      const token = (socket.handshake.auth.token as string) ||
        (socket.handshake.headers.token as string) ||
        (socket.handshake.headers.authorization as string);

      if (!token) {
        throw new AppError(httpStatus.UNAUTHORIZED, "Token missing");
      }

      const payload = verifyToken({
        token,
        access_secret: config.jwt_access_secret as string,
      });

      socket.user = payload as IJwtPayload;
      next();
    } catch (err) {
      console.error("Socket auth error:", err);
      socket.disconnect(true);
    }
  });

  // =====================
  // Connection
  // =====================
  io.on("connection", (socket: Socket) => {
    const userId = socket.user.userId;

    if (!connectedUsers.has(userId)) {
      connectedUsers.set(userId, { socketIDs: new Set() });
    }


    connectedUsers.get(userId)!.socketIDs.add(socket.id);
    socketUserMap.set(socket.id, userId);

    if (connectedUsers.get(userId)?.socketIDs.size === 1) {
      socket.broadcast.emit("userOnline", { userId });
    }
    // =====================
    // Join chat (private / group)
    // =====================
    socket.on("joinChat", async ({ chatId }) => {
      if (!isValidId(chatId)) return;

      const chat = await Chat.findOne({
        _id: chatId,
        participants: { $in: [userId] },
      }).select("_id");
      console.log(chat, "chat in joinChat");
      if (!chat) return;
      socket.join(`chat:${chatId}`);
      openChats.set(`${socket.id}:${chatId}`, true);
      console.log(openChats, "openChats after joinChat");
      // socket.join(`chat:${chatId}`);
      // openChats.set(`${userId}:${chatId}`, true);
    });

    socket.on("leaveChat", ({ chatId }) => {
      socket.leave(`chat:${chatId}`);
      openChats.delete(`${socket.id}:${chatId}`);
      console.log(openChats, "openChats after joinChat");
    });

    // =====================
    // Send message (private + group)
    // =====================
    socket.on("sendMessage", async ({ chatId, text, file }) => {
      try {
        if (!isValidId(chatId)) {
          return socket.emit("error", { message: "Invalid chatId" });
        }

        if (!text?.trim() && (!Array.isArray(file) || !file.length)) {
          return socket.emit("error", { message: "Empty message" });
        }

        const chat = await Chat.findOne({
          _id: chatId,
          participants: userId,
        });

        if (!chat) {
          return socket.emit("error", { message: "Chat not found" });
        }

        if (!chat.isGroupChat) {
          const otherUserId = chat.participants.find(
            (participantId) => participantId.toString() !== userId,
          );
          if (otherUserId && await isBlockedEitherWay(userId, otherUserId.toString())) {
            return socket.emit("error", {
              message: "Messages are disabled because one user has blocked the other",
            });
          }
        }

        // Save message
        const filteredText = typeof text === 'string'
          ? maskObjectionableContent(text)
          : '';
        const message = await Message.create({
          chatId,
          sender: userId,
          text: filteredText,
          file: file || [],
        });

        // Update last message
        chat.lastMessage = {
          text: message.text || "",
          file: message.file || [],
          sender: userId as any,
        };
        chat.isVisibleFor = chat.participants; // make chat visible for all participants

        // Update unseen count
        chat.participants.forEach((pid) => {
          const pidStr = pid.toString();
          if (pidStr === userId) return;

          const isOpen = isChatOpenForUser(pidStr, chatId);

          if (isOpen) {
            chat.unseenMessageCount.set(pidStr, 0);
          } else {
            const prev = chat.unseenMessageCount.get(pidStr) || 0;
            chat.unseenMessageCount.set(pidStr, prev + 1);
          }
        });

        await chat.save();

        // Emit to room
        io.to(`chat:${chatId}`).emit("receiveMessage", {
          chatId,
          message: {
            _id: message._id,
            sender: userId,
            text: message.text,
            file: message.file,
            createdAt: message.createdAt,
          },
          lastMessage: chat.lastMessage,
          // unseenMessageCount: chat.unseenMessageCount,
        });
        // 2️⃣ Emit chatList update (users who are NOT in this chat screen)
        chat.participants.forEach((pid) => {
          const pidStr = pid.toString();
          if (pidStr === userId) return;
          const payload = {
            chatId: chat._id.toString(),
            lastMessage: {
              text: message.text,
              file: message.file,
              sender: userId,
              createdAt: message.createdAt,
            },
            unseenCount: chat.unseenMessageCount.get(pidStr) || 0,
            updatedAt: chat.updatedAt,
          };



          const sockets = connectedUsers.get(pidStr)?.socketIDs;
          console.log(sockets, "sockets to emit chatListUpdate", connectedUsers);
          if (!sockets) return;

          sockets.forEach((sid) => {
            io.to(sid).emit("chatListUpdate", payload);
            console.log("chatListUpdate emitted to", sid, payload);
          });
        });

      } catch (err) {
        console.error("sendMessage error:", err);
        socket.emit("error", { message: "Internal server error" });
      }
    });

    // =====================
    // Typing (group + private)
    // =====================
    socket.on("typing", ({ chatId, isTyping }) => {
      if (!isValidId(chatId)) return;

      socket.to(`chat:${chatId}`).emit("typing", {
        chatId,
        userId,
        isTyping,
      });
    });

    // =====================
    // Block / unblock a user (same rules as the REST /block endpoints)
    // =====================
    type BlockAck = (response: {
      success: boolean;
      message: string;
      data?: unknown;
    }) => void;

    const replyBlock = (
      ack: unknown,
      event: string,
      response: { success: boolean; message: string; data?: unknown },
    ) => {
      if (typeof ack === "function") {
        (ack as BlockAck)(response);
      } else if (!response.success) {
        socket.emit("error", { message: response.message });
      } else {
        socket.emit(event, response);
      }
    };

    const canBlock = () =>
      socket.user.role === USER_ROLE.CLIENT ||
      socket.user.role === USER_ROLE.GUARD;

    const toBlockError = (err: unknown) => {
      if (err instanceof AppError) return err.message;
      console.error("block socket error:", err);
      return "Internal server error";
    };

    socket.on("blockUser", async (payload, ack) => {
      const targetId = payload?.userId;
      if (!canBlock()) {
        return replyBlock(ack, "userBlocked", {
          success: false,
          message: "You are not authorized",
        });
      }
      try {
        await blockServices.blockUser(userId, targetId);
        const data = await emitBlockStatusChange(userId, targetId);
        replyBlock(ack, "userBlocked", {
          success: true,
          message: "User blocked successfully",
          data,
        });
      } catch (err) {
        replyBlock(ack, "userBlocked", {
          success: false,
          message: toBlockError(err),
        });
      }
    });

    socket.on("unblockUser", async (payload, ack) => {
      const targetId = payload?.userId;
      if (!canBlock()) {
        return replyBlock(ack, "userUnblocked", {
          success: false,
          message: "You are not authorized",
        });
      }
      try {
        await blockServices.unblockUser(userId, targetId);
        const data = await emitBlockStatusChange(userId, targetId);
        replyBlock(ack, "userUnblocked", {
          success: true,
          message: "User unblocked successfully",
          data,
        });
      } catch (err) {
        replyBlock(ack, "userUnblocked", {
          success: false,
          message: toBlockError(err),
        });
      }
    });

    socket.on("getBlockStatus", async (payload, ack) => {
      const targetId = payload?.userId;
      if (!isValidId(targetId)) {
        return replyBlock(ack, "blockStatus", {
          success: false,
          message: "Invalid user id",
        });
      }
      try {
        const state = await getBlockState(userId, targetId);
        replyBlock(ack, "blockStatus", {
          success: true,
          message: "Block status fetched successfully",
          data: { userId: targetId, ...state },
        });
      } catch (err) {
        replyBlock(ack, "blockStatus", {
          success: false,
          message: toBlockError(err),
        });
      }
    });

    // =====================
    // Disconnect
    // =====================
    socket.on("disconnect", () => {
      const uid = socketUserMap.get(socket.id);
      if (!uid) return;

      socketUserMap.delete(socket.id);
      const user = connectedUsers.get(uid);

      if (user) {
        user.socketIDs.delete(socket.id);
        if (user.socketIDs.size === 0) {
          connectedUsers.delete(uid);
          socket.broadcast.emit("userOffline", { userId: uid });
        }
      }

      for (const key of openChats.keys()) {
        if (key.startsWith(`${socket.id}:`)) {
          openChats.delete(key);
        }
      }
    });
  });
}


// =====================
// Block status change
// =====================
// Tells every device of both users that the block state between them changed,
// so open chat screens can disable or re-enable the input right away.
// Returns the state as seen by the user who blocked / unblocked.
export const emitBlockStatusChange = async (actorId: string, targetId: string) => {
  const [actorState, targetState, chat] = await Promise.all([
    getBlockState(actorId, targetId),
    getBlockState(targetId, actorId),
    Chat.findOne({
      isGroupChat: false,
      participants: { $all: [actorId, targetId] },
    }).select("_id"),
  ]);
  const chatId = chat?._id.toString() || null;

  const actorPayload = { chatId, userId: targetId, ...actorState };
  const targetPayload = { chatId, userId: actorId, ...targetState };

  if (io) {
    connectedUsers.get(actorId)?.socketIDs.forEach((sid) =>
      io.to(sid).emit("blockStatusChanged", actorPayload),
    );
    connectedUsers.get(targetId)?.socketIDs.forEach((sid) =>
      io.to(sid).emit("blockStatusChanged", targetPayload),
    );
  }

  return actorPayload;
};


// =====================
// Emit notification
// =====================
export const emitNotification = async ({
  senderId,
  receiverId,
  message,
  type
}: Partial<INotification>) => {
  if (!io) throw new Error('Socket.IO not initialized');

  // Get all connected sockets for receiver
  const userSockets = connectedUsers.get(receiverId!.toString())?.socketIDs;

  // Get unread count from DB
  // const unreadCount = await Notification.countDocuments({ receiverId, isRead: false });



  // Save to DB asynchronously
  const notificationComplete = await Notification.create({
    senderId,
    receiverId,
    message,
    type,
    isRead: false,
  }).catch((err) => console.error('Notification save error:', err));

  const receiver = await User.findById(receiverId);
  console.log("test for fcm",receiver,userSockets)
  // Emit to all connected sockets
  if (userSockets && message) {
    userSockets.forEach((socketID) => {
      io.to(socketID).emit('notification', {
        success: true,
        statusCode: 200,
        data: notificationComplete
      });
    });
  } 
   if ( receiver?.fcmToken) {
    // User is offline: use FCM
    console.log('📱 Push notification sent via FCM');
    try {
      await firebaseAdmin.messaging().send({
        token: receiver.fcmToken,
        notification: {
          title: message?.title,
          body: message?.body || 'You have a new update!',
        },
        data: {
          userId: senderId!.toString(),
          type: type || 'default',
        },
      });
      // console.log('📱 Push notification sent via FCM');
    } catch (err) {
      console.error('❌ Error sending FCM push:', err);
    }
  }
  return notificationComplete
};


export const deleteMessageConfirmation = async ({ targetId, senderId, chatId, messageId }: any) => {
  const isOpen = isChatOpenForUser(targetId, chatId);

  if (isOpen) {
    const payload = {
      chatId,
      messageId
    }
    //  Emit to Target
    // -------------------------------
    const targetSockets = connectedUsers.get(targetId)?.socketIDs || [];
    targetSockets.forEach((sid) => io.to(sid).emit("deleteMessage", payload));

    // -------------------------------
    // Emit to Sender's Other Devices
    // -------------------------------
    const senderSockets = connectedUsers.get(senderId)?.socketIDs || [];
    senderSockets.forEach((sid) => {
      io.to(sid).emit("deleteMessage", payload);
    });
  }

}



const isChatOpenForUser = (userId: string, chatId: string) => {
  const userSockets = connectedUsers.get(userId)?.socketIDs;
  if (!userSockets) return false;

  for (const sid of userSockets) {
    if (openChats.get(`${sid}:${chatId}`)) {
      return true;
    }
  }
  return false;
};


export const emergencyServicerNotification = async (nearbyUsers: any[], sosService: any, getServiceDetails: any) => {

  // Iterate only over online users
  for (const user of nearbyUsers) {
    const connected = connectedUsers.get(user._id.toString());
    if (!connected) continue; // skip offline

    for (const socketId of connected.socketIDs) {
      io.to(socketId).emit('emergencyServiceNotification', {
        message: 'Ad-hoc verzoek ontvangen',
        data: getServiceDetails,
      });
    }
  }
}

export const multiBookingNotification = async (
  nearbyUsers: any[],
  serviceDetails: any
) => {
  for (const user of nearbyUsers) {
    const connected = connectedUsers.get(user._id.toString());

    if (connected) {
      // User online: socket emit
      for (const socketId of connected.socketIDs) {
        io.to(socketId).emit('multiBookingNotification', {
          message: 'New multi guard booking available nearby',
          data: serviceDetails,
        });
      }
    } else {
      // User offline: FCM push
      const receiver = await User.findById(user._id).select('fcmToken');

      if (!receiver?.fcmToken) continue;

      try {
        await firebaseAdmin.messaging().send({
          token: receiver.fcmToken,
          notification: {
            title: 'New Booking Nearby',
            body: 'New multi guard booking available nearby',
          },
          data: {
            type: 'multiBookingNotification',
            serviceDetails: JSON.stringify(serviceDetails),
          },
        });
      } catch (err) {
        console.error(`❌ FCM push failed for user ${user._id}:`, err);
      }
    }
  }
};
export const serviceJoinNotification = async ({ clientId, payload }: any) => {
  const connected = connectedUsers.get(clientId.toString());

  if (connected) {
    // User online: socket emit
    for (const socketId of connected.socketIDs) {
      io.to(socketId).emit('serviceJoinNotification', {
        message: 'Join a new guard',
        data: payload,
      });
    }
  } else {
    // User offline: FCM push
    const receiver = await User.findById(clientId).select('fcmToken');

    if (!receiver?.fcmToken) return;

    try {
      await firebaseAdmin.messaging().send({
        token: receiver.fcmToken,
        notification: {
          title: 'Join a new guard',
          body: 'A new guard has joined your service',
        },
        data: {
          type: 'serviceJoinNotification',
          payload: JSON.stringify(payload),
        },
      });
    } catch (err) {
      console.error(`❌ FCM push failed for client ${clientId}:`, err);
    }
  }
};
