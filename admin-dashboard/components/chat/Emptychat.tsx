"use client";

// components/chat/EmptyChat.tsx

import { MessageCircle } from "lucide-react";

export default function EmptyChat() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 bg-muted/20 px-6 text-center w-full">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 dark:bg-teal-950">
        <MessageCircle className="h-7 w-7 text-teal-600" strokeWidth={1.75} />
      </div>
      <div className="space-y-1">
        <p className="text-sm font-medium text-foreground">
          No conversation selected
        </p>
        <p className="max-w-xs text-sm text-muted-foreground">
          Pick someone from the list on the left to see your messages, or start
          a new conversation from their profile.
        </p>
      </div>
    </div>
  );
}
