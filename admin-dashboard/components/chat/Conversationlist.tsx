"use client";

// components/chat/ConversationList.tsx

import { useEffect, useRef } from "react";
import { useGetChatListQuery } from "@/redux/api/chatApi";
// import { useChatSocket } from "./ChatUtils";
// import ConversationItem from "./ConversationItem";
import type { ChatListItem } from "./Type";
import { useChatSocket } from "./Chatutils";
import ConversationItem from "./Conversationitem";

interface ConversationListProps {
  search: string;
  activeChatId: string | null;
  onSelectChat: (chat: ChatListItem) => void;
}

export default function ConversationList({
  search,
  activeChatId,
  onSelectChat,
}: ConversationListProps) {
  const { data, isLoading, isFetching, refetch } = useGetChatListQuery({
    searchTerm: search || undefined,
    limit: 30,
  });
  const { onlineUserIds, subscribeToMessages } = useChatSocket();

  // Keep the "last message" preview and ordering fresh even for chats the
  // user doesn't currently have open.
  const refetchRef = useRef(refetch);
  refetchRef.current = refetch;
  useEffect(() => {
    return subscribeToMessages(() => {
      refetchRef.current();
    });
  }, [subscribeToMessages]);

  const chats: ChatListItem[] = data?.data?.chats ?? [];

  if (isLoading) {
    return (
      <div className="flex-1 space-y-1 overflow-y-auto px-2 py-1">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-3 rounded-lg px-3 py-2.5"
          >
            <div className="h-11 w-11 shrink-0 animate-pulse rounded-full bg-muted" />
            <div className="flex-1 space-y-2">
              <div className="h-3 w-2/3 animate-pulse rounded bg-muted" />
              <div className="h-2.5 w-1/2 animate-pulse rounded bg-muted" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!chats.length) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-1 px-6 py-10 text-center">
        <p className="text-sm font-medium text-foreground">
          {search ? "No matches" : "No conversations yet"}
        </p>
        <p className="text-xs text-muted-foreground">
          {search
            ? `Nothing matches "${search}".`
            : "Start a chat from someone's profile to see it here."}
        </p>
      </div>
    );
  }

  return (
    <div
      className={`flex-1 space-y-0.5 overflow-y-auto px-2 py-1 ${
        isFetching ? "opacity-90" : ""
      }`}
    >
      {chats.map((chat) => (
        <ConversationItem
          key={chat._id}
          chat={chat}
          active={chat._id === activeChatId}
          isOnline={onlineUserIds.has(chat.userId) || chat.isOnline}
          onClick={() => onSelectChat(chat)}
        />
      ))}
    </div>
  );
}
