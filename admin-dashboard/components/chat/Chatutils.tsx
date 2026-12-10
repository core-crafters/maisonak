"use client";

// components/chat/ChatUtils.tsx
// Socket connection lifecycle, a small context so nested components can
// reach the socket + presence state without prop drilling, and the plain
// formatting helpers used across the chat UI.

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  ReactNode,
} from "react";
import { io, Socket } from "socket.io-client";
import { getSocketUrl } from "@/redux/getBaseUrl";
import type {
  JoinChatPayload,
  SendMessagePayload,
  ReceiveMessagePayload,
  UserOnlinePayload,
  UserOfflinePayload,
  LastMessagePreview,
} from "./Type";

// ---------------------------------------------------------------------------
// Formatting helpers
// ---------------------------------------------------------------------------

export function getInitials(name: string): string {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  const initials = parts.slice(0, 2).map((p) => p[0]?.toUpperCase() ?? "");
  return initials.join("") || "?";
}

export function formatMessageTime(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function formatConversationTime(iso: string): string {
  const date = new Date(iso);
  const now = new Date();
  const sameDay = date.toDateString() === now.toDateString();
  if (sameDay) {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (date.toDateString() === yesterday.toDateString()) return "Yesterday";

  const sameYear = date.getFullYear() === now.getFullYear();
  return date.toLocaleDateString([], {
    month: "short",
    day: "numeric",
    year: sameYear ? undefined : "numeric",
  });
}

export function formatDayDivider(iso: string): string {
  const date = new Date(iso);
  const now = new Date();
  const sameDay = date.toDateString() === now.toDateString();
  if (sameDay) return "Today";

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (date.toDateString() === yesterday.toDateString()) return "Yesterday";

  return date.toLocaleDateString([], {
    month: "long",
    day: "numeric",
    year: date.getFullYear() === now.getFullYear() ? undefined : "numeric",
  });
}

/** True when two ISO timestamps fall on different calendar days. */
export function isDifferentDay(a: string, b: string): boolean {
  return new Date(a).toDateString() !== new Date(b).toDateString();
}

export function previewText(lastMessage?: LastMessagePreview): string {
  if (!lastMessage) return "";
  if (lastMessage.text) return lastMessage.text;
  if (lastMessage.file?.length) {
    return lastMessage.file.length > 1
      ? `${lastMessage.file.length} files`
      : "Sent a file";
  }
  return "";
}

export function isImageFile(path: string): boolean {
  return /\.(png|jpe?g|gif|webp|svg)$/i.test(path);
}

export function fileNameFromPath(path: string): string {
  const parts = path.split("/");
  return decodeURIComponent(parts[parts.length - 1] ?? path);
}

// ---------------------------------------------------------------------------
// Socket context
// ---------------------------------------------------------------------------

interface ChatSocketContextValue {
  socket: Socket | null;
  connected: boolean;
  onlineUserIds: Set<string>;
  joinChat: (chatId: string) => void;
  sendMessage: (payload: SendMessagePayload) => void;
  subscribeToMessages: (
    handler: (payload: ReceiveMessagePayload) => void,
  ) => () => void;
}

const ChatSocketContext = createContext<ChatSocketContextValue | null>(null);

export function useChatSocket(): ChatSocketContextValue {
  const ctx = useContext(ChatSocketContext);
  if (!ctx) {
    throw new Error("useChatSocket must be used within a ChatSocketProvider");
  }
  return ctx;
}

export function ChatSocketProvider({
  token,
  children,
}: {
  token: string | null | undefined;
  children: ReactNode;
}) {
  const socketRef = useRef<Socket | null>(null);
  const [connected, setConnected] = useState(false);
  const [onlineUserIds, setOnlineUserIds] = useState<Set<string>>(new Set());
  const messageHandlersRef = useRef<
    Set<(payload: ReceiveMessagePayload) => void>
  >(new Set());

  useEffect(() => {
    if (!token) return;

    const socket = io(getSocketUrl(), {
      // Sent in the handshake; read on the server as socket.handshake.auth.token
      auth: { token },
      // Kept as a fallback for servers that read a plain header instead.
      extraHeaders: { Authorization: `Bearer ${token}` },
      transports: ["websocket"],
    });
    socketRef.current = socket;

    socket.on("connect", () => setConnected(true));
    socket.on("disconnect", () => setConnected(false));

    socket.on("receiveMessage", (payload: ReceiveMessagePayload) => {
      messageHandlersRef.current.forEach((handler) => handler(payload));
    });

    socket.on("userOnline", (payload: UserOnlinePayload) => {
      setOnlineUserIds((prev) => {
        const next = new Set(prev);
        next.add(payload.userId);
        return next;
      });
    });

    socket.on("userOffline", (payload: UserOfflinePayload) => {
      setOnlineUserIds((prev) => {
        const next = new Set(prev);
        next.delete(payload.userId);
        return next;
      });
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
      setConnected(false);
    };
  }, [token]);

  const joinChat = (chatId: string) => {
    socketRef.current?.emit("joinChat", { chatId } satisfies JoinChatPayload);
  };

  const sendMessage = (payload: SendMessagePayload) => {
    socketRef.current?.emit("sendMessage", payload);
  };

  const subscribeToMessages = (
    handler: (payload: ReceiveMessagePayload) => void,
  ) => {
    messageHandlersRef.current.add(handler);
    return () => {
      messageHandlersRef.current.delete(handler);
    };
  };

  const value = useMemo<ChatSocketContextValue>(
    () => ({
      socket: socketRef.current,
      connected,
      onlineUserIds,
      joinChat,
      sendMessage,
      subscribeToMessages,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [connected, onlineUserIds],
  );

  return (
    <ChatSocketContext.Provider value={value}>
      {children}
    </ChatSocketContext.Provider>
  );
}
