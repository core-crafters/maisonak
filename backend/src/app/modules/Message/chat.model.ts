// chat.model.ts
import { Schema, model, Types } from 'mongoose';
import { IChat, IMessage } from './chat.interface';


const ChatSchema = new Schema<IChat>(
  {
    // all participant user ids
    participants: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
    ],

    // who can currently see the chat
    isVisibleFor: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    lastMessage: {
      text: { type: String, default: "" },
      file: { type: [String], default: [] },
      sender: { type: Schema.Types.ObjectId, ref: "User" },
    },

    isGroupChat: {
      type: Boolean,
      default: false,
    },

    groupName: {
      type: String,
    },

    groupPhoto: {
      type: String,
    },

    // who can edit group (admins)
    groupEditPermission: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },

    ],
    chatKey: {
      type: String,
      unique: true,
      sparse: true,
      index: true,
    },

    serviceId: {
      type: Schema.Types.ObjectId,
      ref: "Service",
      default: null,
    },

    // unread message count per user
    unseenMessageCount: {
      type: Map,
      of: Number,
      default: {},
    },
  },
  { timestamps: true }
);

/** ===========================
 *  CHAT MODEL INDEXES
 *  =========================== */

ChatSchema.index({ participants: 1 });
ChatSchema.index({ participants: 1, updatedAt: -1 });
ChatSchema.index({ isVisibleFor: 1 });
ChatSchema.index({ serviceId: 1 });
ChatSchema.index({ isGroupChat: 1 });






const MessageSchema = new Schema<IMessage>(
  {
    chatId: { type: Schema.Types.ObjectId, ref: 'Chat', required: true },
    sender: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    file: { type: [String], default: [] },
    text: { type: String, default: '' },
    deletedForUser: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
        default: [],
      },
    ],

  },
  {
    timestamps: true,
    toJSON: {
      transform(doc, ret) {
        delete ret.deletedForUser;
        return ret;
      },
    },
    toObject: {
      transform(doc, ret) {
        delete ret.deletedForUser;
        return ret;
      },
    }
  }
);

/** ===========================
 *  MESSAGE MODEL INDEXES
 *  =========================== */



// main chat message list (pagination, latest first)
MessageSchema.index({ chatId: 1, createdAt: -1 });

// optional: sender filter inside a chat (only if really needed)
MessageSchema.index({ chatId: 1, sender: 1, createdAt: -1 });

export const Chat = model<IChat>('Chat', ChatSchema);
export const Message = model<IMessage>('Message', MessageSchema);
