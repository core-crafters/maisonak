"use client";

// components/chat/ChatList.tsx

import { useState } from "react";
// import Search from "./Search";
// import ConversationList from "./ConversationList";
import type { ChatListItem } from "./Type";
import Search from "./Search";
import ConversationList from "./Conversationlist";

interface ChatListProps {
  activeChatId: string | null;
  onSelectChat: (chat: ChatListItem) => void;
}

export default function ChatList({
  activeChatId,
  onSelectChat,
}: ChatListProps) {
  const [search, setSearch] = useState("");

  return (
    <div className="flex h-full w-full flex-col border-r bg-background">
      <div className="border-b px-4 py-5">
        <h2 className="text-base font-semibold text-foreground">Messages</h2>
      </div>
      <Search value={search} onChange={setSearch} />
      <ConversationList
        search={search}
        activeChatId={activeChatId}
        onSelectChat={onSelectChat}
      />
    </div>
  );
}
