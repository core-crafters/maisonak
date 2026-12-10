"use client";

// components/chat/ChatHeader.tsx

import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { getImageUrl } from "@/redux/getBaseUrl";
import { getInitials } from "./Chatutils";

interface ChatHeaderProps {
  fullName: string;
  profileImage: string;
  isOnline: boolean;
  onBack?: () => void;
}

export default function ChatHeader({
  fullName,
  profileImage,
  isOnline,
  onBack,
}: ChatHeaderProps) {
  return (
    <div className="flex items-center gap-3 border-b bg-background px-4 py-3">
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to conversations"
          className="-ml-1 rounded-full p-1.5 text-muted-foreground hover:bg-muted md:hidden"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
      )}

      <div className="relative shrink-0">
        {profileImage ? (
          <Image
            src={getImageUrl(profileImage)}
            alt={fullName}
            width={40}
            height={40}
            className="h-10 w-10 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-600 text-sm font-medium text-white">
            {getInitials(fullName)}
          </div>
        )}
        {isOnline && (
          <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-background bg-green-500" />
        )}
      </div>

      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-foreground">
          {fullName}
        </p>
        <p className="text-xs text-muted-foreground">
          {isOnline ? "Online" : "Offline"}
        </p>
      </div>
    </div>
  );
}
