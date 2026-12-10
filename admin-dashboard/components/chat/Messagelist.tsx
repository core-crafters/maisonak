"use client";

// components/chat/MessageList.tsx
//
// Pagination note: per the API contract, `cursor` is fixed to the moment the
// chat was opened, and loading older messages is done by *increasing*
// `limit` on the same query rather than paging with a moving cursor. So on
// scroll-to-top we bump `limit` and refetch; the response is the full set up
// to the new limit, which we merge with anything the socket has already
// pushed in locally.

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import { FileText, Loader2 } from "lucide-react";
import { useLazyGetChatQuery } from "@/redux/api/chatApi";
import { getImageUrl } from "@/redux/getBaseUrl";
import {
  formatDayDivider,
  formatMessageTime,
  getInitials,
  isDifferentDay,
  isImageFile,
  fileNameFromPath,
  useChatSocket,
} from "./Chatutils";
import type { ChatMessage } from "./Type";

const PAGE_SIZE = 50;

export interface MessageListHandle {
  appendOptimisticMessage: (message: ChatMessage) => void;
}

interface MessageListProps {
  chatId: string;
  currentUserId: string;
  /** Shown next to your own messages. Falls back to initials if omitted. */
  currentUserAvatar?: string;
  currentUserName?: string;
}

function MessageAvatar({
  name,
  image,
}: {
  name: string;
  image?: string;
}) {
  if (image) {
    return (
      <Image
        src={getImageUrl(image)}
        alt={name}
        width={28}
        height={28}
        className="h-7 w-7 shrink-0 rounded-full object-cover"
      />
    );
  }




  console.log(name);
  
  return (
    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-600 text-[10px] font-medium text-white">
      {getInitials(name)}
    </div>
  );
}

function mergeMessages(base: ChatMessage[], incoming: ChatMessage[]): ChatMessage[] {
  const byId = new Map<string, ChatMessage>();
  [...base, ...incoming].forEach((m) => byId.set(m._id, m));
  return Array.from(byId.values()).sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
  );
}

const MessageList = forwardRef<MessageListHandle, MessageListProps>(
  function MessageList(
    { chatId, currentUserId, currentUserAvatar, currentUserName = "You" },
    ref,
  ) {
    const [trigger, { isFetching }] = useLazyGetChatQuery();
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [limit, setLimit] = useState(PAGE_SIZE);
    const [hasMore, setHasMore] = useState(true);
    const [initialLoading, setInitialLoading] = useState(true);

    const cursorRef = useRef<string>(new Date().toISOString());
    const containerRef = useRef<HTMLDivElement>(null);
    const bottomRef = useRef<HTMLDivElement>(null);
    const prevScrollHeightRef = useRef(0);
    const isLoadingMoreRef = useRef(false);
    const { joinChat, subscribeToMessages } = useChatSocket();

    // Reset everything when switching conversations.
    useEffect(() => {
      cursorRef.current = new Date().toISOString();
      setMessages([]);
      setLimit(PAGE_SIZE);
      setHasMore(true);
      setInitialLoading(true);
      joinChat(chatId);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [chatId]);

    // Fetch whenever the limit grows (including the first fetch for a chat).
    useEffect(() => {
      let cancelled = false;
      (async () => {
        const res = await trigger({
          chatId,
          params: { limit, cursor: cursorRef.current },
        }).unwrap();
        if (cancelled) return;

        const fetched = res?.data?.messages ?? [];
        setMessages((prev) => mergeMessages(prev, fetched));
        setHasMore(fetched.length >= limit && res?.data?.nextCursor !== null);
        setInitialLoading(false);
        isLoadingMoreRef.current = false;
      })();
      return () => {
        cancelled = true;
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [chatId, limit]);

    // Live updates from the socket.
    useEffect(() => {
      return subscribeToMessages((payload) => {
        if (payload.chatId !== chatId) return;
        setMessages((prev) => {
          // If this is the server echo of a message we sent optimistically,
          // drop the temp entry so we don't show it twice.
          const withoutOptimistic = prev.filter(
            (m) =>
              !(
                m.isOptimistic &&
                m.text === payload.message.text &&
                (typeof m.sender === "string"
                  ? m.sender
                  : m.sender._id) === currentUserId,
              ),
          );
          return mergeMessages(withoutOptimistic, [payload.message]);
        });
      });
    }, [chatId, currentUserId, subscribeToMessages]);

    // Auto-scroll to bottom on new messages, but only if the user is already
    // near the bottom (so it doesn't yank them down while reading history).
    const messageCount = messages.length;
    useEffect(() => {
      if (isLoadingMoreRef.current) return;
      const el = containerRef.current;
      if (!el) return;
      const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 200;
      if (nearBottom || initialLoading) {
        bottomRef.current?.scrollIntoView({ behavior: initialLoading ? "auto" : "smooth" });
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [messageCount]);

    // Preserve scroll position when older messages are prepended.
    useEffect(() => {
      if (!isLoadingMoreRef.current) return;
      const el = containerRef.current;
      if (!el) return;
      el.scrollTop = el.scrollHeight - prevScrollHeightRef.current;
    }, [messageCount]);

    useImperativeHandle(ref, () => ({
      appendOptimisticMessage: (message: ChatMessage) => {
        setMessages((prev) => mergeMessages(prev, [message]));
      },
    }));

    const handleScroll = () => {
      const el = containerRef.current;
      if (!el || isFetching || !hasMore || initialLoading) return;
      if (el.scrollTop < 80) {
        isLoadingMoreRef.current = true;
        prevScrollHeightRef.current = el.scrollHeight;
        setLimit((l) => l + PAGE_SIZE);
      }
    };

    const grouped = useMemo(() => messages, [messages]);

    return (
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="flex-1 space-y-1 overflow-y-auto bg-muted/20 px-4 py-4"
      >
        {isFetching && !initialLoading && (
          <div className="flex justify-center py-2">
            <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
          </div>
        )}

        {initialLoading ? (
          <div className="flex h-full items-center justify-center">
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
          </div>
        ) : grouped.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-1 text-center">
            <p className="text-sm font-medium text-foreground">No messages yet</p>
            <p className="text-xs text-muted-foreground">Say hello to start the conversation.</p>
          </div>
        ) : (
          grouped.map((message, index) => {
            const prev = grouped[index - 1];
            const showDivider = !prev || isDifferentDay(prev.createdAt, message.createdAt);
            const senderId =
              typeof message.sender === "string" ? message.sender : message.sender._id;
            const isOwn = senderId === currentUserId;
            const senderName = isOwn
              ? currentUserName
              : typeof message.sender === "string"
                ? "Unknown"
                : message.sender.fullName;
            const senderImage = isOwn
              ? currentUserAvatar
              : typeof message.sender === "string"
                ? undefined
                : message.sender.profileImage;

            return (
              <div key={message._id}>
                {showDivider && (
                  <div className="my-3 flex items-center justify-center">
                    <span className="rounded-full bg-background px-3 py-1 text-[11px] font-medium text-muted-foreground shadow-sm">
                      {formatDayDivider(message.createdAt)}
                    </span>
                  </div>
                )}
                <div
                  className={`flex items-end gap-2 ${
                    isOwn ? "flex-row-reverse justify-start" : "justify-start"
                  }`}
                >
                  <MessageAvatar name={senderName} image={senderImage} />
                  <div
                    className={`max-w-[75%] rounded-2xl px-3.5 py-2 text-sm shadow-sm ${
                      isOwn
                        ? "rounded-br-sm bg-teal-600 text-white"
                        : "rounded-bl-sm bg-background text-foreground"
                    } ${message.isOptimistic ? "opacity-70" : ""}`}
                  >
                    {message.file?.length > 0 && (
                      <div className="mb-1 space-y-1.5">
                        {message.file.map((path) =>
                          isImageFile(path) ? (
                         
                            <Image
                              key={path}
                              src={getImageUrl(path)}
                              alt="attachment"
                              width={220}
                              height={160}
                              className="max-h-52 w-full rounded-lg object-cover"
                            />

                            
                          ) : (
                            <a
                              key={path}
                              href={getImageUrl(path)}
                              target="_blank"
                              rel="noreferrer"
                              className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs underline-offset-2 hover:underline ${
                                isOwn ? "bg-teal-700/50" : "bg-muted"
                              }`}
                            >
                              <FileText className="h-4 w-4 shrink-0" />
                              <span className="truncate">{fileNameFromPath(path)}</span>
                            </a>
                          ),
                        )}
                      </div>
                    )}
                    {message.text && (
                      <p className="whitespace-pre-wrap break-words">{message.text}</p>
                    )}
                    <p
                      className={`mt-0.5 text-right text-[10px] ${
                        isOwn ? "text-teal-100" : "text-muted-foreground"
                      }`}
                    >
                      {formatMessageTime(message.createdAt)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })
        )}
        <div ref={bottomRef} />
      </div>
    );
  },
);

export default MessageList;