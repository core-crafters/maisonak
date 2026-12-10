
import { Types, Document } from "mongoose";

export interface ILastMessage {
  text: string;
  file: string[];
  sender: Types.ObjectId;
}

export interface IChat extends Document {
  _id: Types.ObjectId;

  participants: Types.ObjectId[];        // all participant user ids
  isVisibleFor: Types.ObjectId[];         // who can see the chat

  lastMessage: ILastMessage;
  chatKey: string;

  isGroupChat: boolean;
  groupName: string;
  groupPhoto: string;

  groupEditPermission: Types.ObjectId[];  // group admins

  serviceId?: Types.ObjectId | null;

  unseenMessageCount: Map<string, number>; // userId -> unread count

  createdAt: Date;
  updatedAt: Date;
}

export interface IMessage {
  _id?: Types.ObjectId;
  chatId: Types.ObjectId;
  sender: Types.ObjectId;
  file?: string[];
  customVendorServiceId?: Types.ObjectId;
  text?: string;
  deletedForVendor?: boolean;
  deletedForUser?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}


export interface ICreateGroupPayload {
  serviceId: string; // Must include at least 2 users + creator
  groupName: string;
}