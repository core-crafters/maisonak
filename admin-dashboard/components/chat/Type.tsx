// components/chat/Type.tsx
// Shared types for the chat feature. No JSX here, kept as .tsx to match
// the rest of the folder's naming convention.

export interface LastMessagePreview {
  text: string;
  file: string[];
  sender?: string;
}

export interface ChatListItem {
  _id: string; // chatId
  userId: string; // the other participant's user id
  fullName: string;
  profileImage: string;
  isGroupChat: boolean;
  lastMessage: LastMessagePreview;
  unreadCount: number;
  isOnline: boolean;
  updatedAt: string;
  createdAt: string;
}

export interface ChatListResponse {
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPage: number;
  };
  chats: ChatListItem[];
}

export interface MessageSender {
  _id: string;
  fullName: string;
  profileImage: string;
}

export interface ChatMessage {
  _id: string;
  chatId: string;
  sender: MessageSender | string;
  file: string[];
  text: string;
  deletedForUser?: string[];
  createdAt: string;
  updatedAt?: string;
  // Present only on messages this client just sent, before the server ack
  // has replaced them with the real persisted message.
  isOptimistic?: boolean;
}

export interface GetChatMessagesResponse {
  messages: ChatMessage[];
  nextCursor: string | null;
}

export interface GetChatParams {
  chatId: string;
  params: {
    limit: number;
    cursor: string;
  };
}

// ---- Socket payloads ----

export interface JoinChatPayload {
  chatId: string;
}

export interface SendMessagePayload {
  chatId: string;
  text: string;
  file?: string[];
}

export interface ReceiveMessagePayload {
  chatId: string;
  message: ChatMessage;
  lastMessage: LastMessagePreview;
}

export interface UserOnlinePayload {
  userId: string;
}

export interface UserOfflinePayload {
  userId: string;
}

// ---- Misc ----

export interface DecodedToken {
  email: string;
  exp: number;
  fullName: string;
  googleId: string | null;
  iat: number;
  isVerifiedByAdmin: boolean;
  phone: string;
  role: string;
  userId: string;
}
