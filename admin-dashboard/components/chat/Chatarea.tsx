"use client";

// components/chat/ChatArea.tsx

import { useRef } from "react";
// import ChatHeader from "./ChatHeader";
// import MessageList, { MessageListHandle } from "./MessageList";
// import MessageInput from "./MessageInput";
// import EmptyChat from "./EmptyChat";
// import { useChatSocket } from "./ChatUtils";
import type { ChatListItem } from "./Type";
import MessageList, { MessageListHandle } from "./Messagelist";
import { useChatSocket } from "./Chatutils";
import EmptyChat from "./Emptychat";
import ChatHeader from "./Chatheader";
import MessageInput from "./Messageinput";

interface ChatAreaProps {
  activeChat: ChatListItem | null;
  currentUserId: string;
  currentUserAvatar?: string;
  currentUserName?: string;
  onBack?: () => void;
}

export default function ChatArea({
  activeChat,
  currentUserId,
  currentUserAvatar,
  currentUserName,
  onBack,
}: ChatAreaProps) {
  const messageListRef = useRef<MessageListHandle>(null);
  const { onlineUserIds } = useChatSocket();

  if (!activeChat) {
    return <EmptyChat />;
  }

  const isOnline = onlineUserIds.has(activeChat.userId) || activeChat.isOnline;

  return (
    <div className="flex h-full min-w-0 flex-1 flex-col">
      <ChatHeader
        fullName={activeChat.fullName}
        profileImage={activeChat.profileImage}
        isOnline={isOnline}
        onBack={onBack}
      />
      <MessageList
        ref={messageListRef}
        chatId={activeChat._id}
        currentUserId={currentUserId}
        currentUserAvatar={currentUserAvatar}
        currentUserName={currentUserName}
      />
      <MessageInput
        chatId={activeChat._id}
        currentUserId={currentUserId}
        onOptimisticSend={(message) =>
          messageListRef.current?.appendOptimisticMessage(message)
        }
      />
    </div>
  );
}
