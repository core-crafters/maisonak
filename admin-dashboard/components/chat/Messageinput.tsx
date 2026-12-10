"use client";

// components/chat/MessageInput.tsx

import { useRef, useState } from "react";
import { Paperclip, Send, Smile, X, FileText, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useDocumentUploadMutation } from "@/redux/api/chatApi";
// import { useChatSocket, fileNameFromPath, isImageFile } from "./ChatUtils";
import type { ChatMessage } from "./Type";
import { fileNameFromPath, isImageFile, useChatSocket } from "./Chatutils";

const QUICK_EMOJIS = [
  "😀",
  "😂",
  "😍",
  "👍",
  "🙏",
  "🎉",
  "😢",
  "😮",
  "❤️",
  "🔥",
  "👏",
  "🤔",
  "😅",
  "🙌",
  "✅",
  "😴",
];

interface MessageInputProps {
  chatId: string;
  currentUserId: string;
  onOptimisticSend: (message: ChatMessage) => void;
}

export default function MessageInput({
  chatId,
  currentUserId,
  onOptimisticSend,
}: MessageInputProps) {
  const [text, setText] = useState("");
  const [attachedFiles, setAttachedFiles] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadDocument] = useDocumentUploadMutation();
  const { sendMessage } = useChatSocket();

  const handleFilePick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("uploadChatDocument", file);
      const res = await uploadDocument(formData).unwrap();
      const documents: string[] = res?.data?.documents ?? [];
      setAttachedFiles((prev) => [...prev, ...documents]);
    } catch {
      // Swallow here; a toast/notification system would surface this in a
      // real app. Nothing is attached if the upload fails.
    } finally {
      setUploading(false);
    }
  };

  const removeAttachedFile = (path: string) => {
    setAttachedFiles((prev) => prev.filter((f) => f !== path));
  };

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed && attachedFiles.length === 0) return;

    sendMessage({ chatId, text: trimmed, file: attachedFiles });

    onOptimisticSend({
      _id: `temp-${Date.now()}`,
      chatId,
      sender: currentUserId,
      text: trimmed,
      file: attachedFiles,
      deletedForUser: [],
      createdAt: new Date().toISOString(),
      isOptimistic: true,
    });

    setText("");
    setAttachedFiles([]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="border-t bg-background px-4 py-3">
      {attachedFiles.length > 0 && (
        <div className="mb-2 flex flex-wrap gap-2">
          {attachedFiles.map((path) => (
            <div
              key={path}
              className="flex items-center gap-1.5 rounded-lg bg-muted px-2 py-1 text-xs"
            >
              {isImageFile(path) ? (
                <span className="h-4 w-4 rounded bg-teal-100" />
              ) : (
                <FileText className="h-3.5 w-3.5" />
              )}
              <span className="max-w-[140px] truncate">
                {fileNameFromPath(path)}
              </span>
              <button
                type="button"
                aria-label="Remove attachment"
                onClick={() => removeAttachedFile(path)}
                className="rounded-full p-0.5 hover:bg-background"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-end gap-2">
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          onChange={handleFilePick}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="shrink-0 text-muted-foreground hover:text-foreground"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          aria-label="Attach file"
        >
          {uploading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <Paperclip className="h-5 w-5" />
          )}
        </Button>

        <Popover>
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="shrink-0 text-muted-foreground hover:text-foreground"
              aria-label="Add emoji"
            >
              <Smile className="h-5 w-5" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-64 p-2">
            <div className="grid grid-cols-8 gap-1">
              {QUICK_EMOJIS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  className="rounded p-1 text-lg hover:bg-muted"
                  onClick={() => setText((t) => t + emoji)}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </PopoverContent>
        </Popover>

        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Write a message..."
          rows={1}
          className="max-h-32 min-h-9 flex-1 resize-none rounded-2xl py-2 focus-visible:ring-teal-600"
        />

        <Button
          type="button"
          size="icon"
          className="shrink-0 rounded-full bg-teal-600 hover:bg-teal-700"
          onClick={handleSend}
          disabled={uploading || (!text.trim() && attachedFiles.length === 0)}
          aria-label="Send message"
        >
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
