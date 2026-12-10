"use client";

// components/chat/ChatLayout.tsx
//
// Mount this from a route like app/chat/[[...userId]]/page.tsx, passing the
// optional `userId` route param as `targetUserId`. When present, we resolve
// it to a chat via `createChat` (creates it if it doesn't exist yet) and
// open it automatically — this is the "message someone from their profile"
// flow described in the spec.

import { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { jwtDecode } from "jwt-decode";
import { RootState } from "@/redux/store";
import { useCreateChatMutation } from "@/redux/api/chatApi";
// import { ChatSocketProvider } from "./ChatUtils";
// import ChatList from "./ChatList";
// import ChatArea from "./ChatArea";
import type { ChatListItem, DecodedToken } from "./Type";
import { ChatSocketProvider } from "./Chatutils";
import ChatList from "./Chatlist";
import ChatArea from "./Chatarea";

interface ChatLayoutProps {
  targetUserId?: string;

}

export default function ChatLayout({
  targetUserId,
}: ChatLayoutProps) {
  const token = useSelector((state: RootState) => state.auth.accessToken);
  const userInfo = useSelector((state: RootState) => state.auth.userInfo);
  const [activeChat, setActiveChat] = useState<ChatListItem | null>(null);
  const [createChat] = useCreateChatMutation();

  const myProfile= useMemo(() => {
    if (!userInfo) return null;
    try {
      return userInfo;
    } catch {
      return null;
    }
  }, [token]);
  const currentUserId = myProfile?._id ?? "";
  const currentUserName = myProfile?.fullName ?? "You";

  // console.log(myProfile);
  

  // Resolve a `targetUserId` (e.g. from /chat/:userId) into an open chat.
  useEffect(() => {
    if (!targetUserId) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await createChat({ targetId: targetUserId }).unwrap();
        if (cancelled) return;
        const chat = res?.data;
        if (chat) {
          setActiveChat({
            _id: chat.chatId,
            userId: chat.userId,
            fullName: chat.fullName,
            profileImage: chat.profileImage,
            isGroupChat: chat.isGroupChat,
            lastMessage: chat.lastMessage,
            unreadCount: chat.unreadCount,
            isOnline: chat.isOnline,
            updatedAt: chat.updatedAt,
            createdAt: chat.createdAt,
          });
        }
      } catch {
        // Target user couldn't be resolved into a chat; leave the panel on
        // its default (empty) state.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [targetUserId, createChat]);

  return (
    <ChatSocketProvider token={token}>
      <div className="flex h-full w-full overflow-hidden rounded-lg border">
        {/* Conversation list: hidden on mobile once a chat is open */}
        <div
          className={`w-full md:w-80 ${activeChat ? "hidden md:flex" : "flex"}`}
        >
          <ChatList
            activeChatId={activeChat?._id ?? null}
            onSelectChat={setActiveChat}
          />
        </div>

        {/* Chat area: hidden on mobile until a chat is selected */}
        <div
          className={`min-w-0 flex-1 ${activeChat ? "flex" : "hidden md:flex"}`}
        >
          <ChatArea
            activeChat={activeChat}
            currentUserId={currentUserId}
            currentUserAvatar={myProfile?.profileImage}
            currentUserName={currentUserName}
            onBack={() => setActiveChat(null)}
          />
        </div>
      </div>
    </ChatSocketProvider>
  );
}
