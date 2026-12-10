"use client";

// components/chat/ConversationItem.tsx

import Image from "next/image";
import { getImageUrl } from "@/redux/getBaseUrl";
// import { getInitials, formatConversationTime, previewText } from "./ChatUtils";
import type { ChatListItem } from "./Type";
import { previewText, getInitials, formatConversationTime } from "./Chatutils";

interface ConversationItemProps {
  chat: ChatListItem;
  active: boolean;
  isOnline: boolean;
  onClick: () => void;
}

export default function ConversationItem({
  chat,
  active,
  isOnline,
  onClick,
}: ConversationItemProps) {
  const preview = previewText(chat.lastMessage);
  const hasUnread = chat.unreadCount > 0;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
        active ? "bg-teal-50 dark:bg-teal-950/40" : "hover:bg-muted/60"
      }`}
    >
      <div className="relative shrink-0">
        {chat.profileImage ? (
          <Image
            src={getImageUrl(chat.profileImage)}
            alt={chat.fullName}
            width={44}
            height={44}
            className="h-11 w-11 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-600 text-sm font-medium text-white">
            {getInitials(chat.fullName)}
          </div>
        )}
        {isOnline && (
          <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-background bg-green-500" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <p
            className={`truncate text-sm ${
              hasUnread
                ? "font-semibold text-foreground"
                : "font-medium text-foreground"
            }`}
          >
            {chat.fullName}
          </p>
          <span
            className={`shrink-0 text-xs ${
              hasUnread ? "font-medium text-teal-600" : "text-muted-foreground"
            }`}
          >
            {formatConversationTime(chat.updatedAt)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <p
            className={`truncate text-xs ${
              hasUnread
                ? "font-medium text-foreground"
                : "text-muted-foreground"
            }`}
          >
            {preview || "No messages yet"}
          </p>
          {hasUnread && (
            <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-teal-600 px-1.5 text-[11px] font-medium text-white">
              {chat.unreadCount > 99 ? "99+" : chat.unreadCount}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
