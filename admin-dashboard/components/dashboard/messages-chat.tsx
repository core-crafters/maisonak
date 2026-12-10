"use client"

import { useState } from "react"
import { Search, Send, Paperclip, ChevronDown } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

interface Conversation {
  id: string
  name: string
  avatar: string
  lastMessage: string
  time: string
  isOnline?: boolean
}

interface Message {
  id: string
  content: string
  sender: "user" | "other"
  avatar?: string
}

const conversations: Conversation[] = [
  {
    id: "1",
    name: "Florencio Dorrance",
    avatar: "/man-profile-1.png",
    lastMessage: "woohoooo",
    time: "24m",
    isOnline: true,
  },
  { id: "2", name: "Elmer Laverty", avatar: "/woman-profile-1.png", lastMessage: "Haha oh man 🔥", time: "12m" },
  {
    id: "3",
    name: "Lavern Laboy",
    avatar: "/man-profile-2.png",
    lastMessage: "Haha that's terrifying 😅",
    time: "1h",
  },
  {
    id: "4",
    name: "Titus Kitamura",
    avatar: "/woman-profile-two.png",
    lastMessage: "omg, this is amazing",
    time: "5h",
  },
  { id: "5", name: "Geoffrey Mott", avatar: "/man-profile-3.png", lastMessage: "aww 😍", time: "2d" },
  { id: "6", name: "Alfonzo Schuessler", avatar: "/woman-profile-3.png", lastMessage: "perfect!", time: "1m" },
  { id: "7", name: "Milton Follis", avatar: "/man-profile-4.png", lastMessage: "Incredible work!", time: "3h" },
  {
    id: "8",
    name: "Alvin Carney",
    avatar: "/woman-profile-4.png",
    lastMessage: "Can't believe this! 👏",
    time: "7m",
  },
  {
    id: "9",
    name: "Ruben Fagg",
    avatar: "/man-profile-5.png",
    lastMessage: "This is what I needed today!",
    time: "10d",
  },
  { id: "10", name: "Dario Dyer", avatar: "/woman-profile-5.png", lastMessage: "So inspiring! 🌟", time: "15m" },
  {
    id: "11",
    name: "Bobby Weller",
    avatar: "/man-profile-6.png",
    lastMessage: "Absolutely fantastic!",
    time: "30m",
  },
]

const chatMessages: Message[] = [
  { id: "1", content: "omg, this is amazing", sender: "other", avatar: "/man-profile-1.png" },
  { id: "2", content: "perfect! ✅", sender: "other", avatar: "/man-profile-1.png" },
  { id: "3", content: "Wow, this is really epic", sender: "other", avatar: "/man-profile-1.png" },
  { id: "4", content: "How are you?", sender: "user" },
  { id: "5", content: "just ideas for next time", sender: "other", avatar: "/man-profile-1.png" },
  { id: "6", content: "I'll be there in 2 mins 🍩", sender: "other", avatar: "/man-profile-1.png" },
  { id: "7", content: "woohoooo", sender: "user" },
  { id: "8", content: "Haha oh man", sender: "user" },
  { id: "9", content: "Haha that's terrifying 😂", sender: "user" },
  { id: "10", content: "aww", sender: "other", avatar: "/man-profile-1.png" },
  { id: "11", content: "omg, this is amazing", sender: "other", avatar: "/man-profile-1.png" },
  { id: "12", content: "woohoooo 🔥", sender: "other", avatar: "/man-profile-1.png" },
  { id: "13", content: "woohoooo", sender: "user" },
  { id: "14", content: "Haha oh man", sender: "user" },
  { id: "15", content: "Haha that's terrifying 😂", sender: "user" },
]

export function MessagesChat() {
  const [selectedConversation, setSelectedConversation] = useState<Conversation>(conversations[0])
  const [searchQuery, setSearchQuery] = useState("")
  const [message, setMessage] = useState("")

  const filteredConversations = conversations.filter((conv) =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="flex h-[calc(100vh-90px)]   overflow-hidden">
      {/* Conversations List */}
      <div className="w-72 border-r border-[#E5E5E5] flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-[#E5E5E5]">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-xl text-[#060709]">
              Messages
            </span>
            <ChevronDown className="h-4 w-4 text-[#6B7280]" />
            <span className="bg-[#060709] text-white text-xs px-2 py-0.5 rounded-full ml-1">
              12
            </span>
          </div>
        </div>

        {/* Search */}
        <div className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6B7280]" />
            <Input
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-[#F5F5F5] border-[#E5E5E5] rounded-md"
              style={{ borderRadius: "6px" }}
            />
          </div>
        </div>

        {/* Conversation List */}
        <div className="flex-1 overflow-y-auto">
          {filteredConversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => setSelectedConversation(conv)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 hover:bg-[#F5F5F5] transition-colors text-left rounded-xl",
                selectedConversation.id === conv.id &&
                  "bg-[#060709]  text-white hover:bg-[#060709]"
              )}
            >
              <Avatar className="h-12 w-12 shrink-0 rounded-lg">
                <AvatarImage
                  src={conv.avatar || "/placeholder.svg"}
                  className="object-cover"
                />
                <AvatarFallback>{conv.name[0]}</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "font-semibold text-sm truncate",
                      selectedConversation.id === conv.id
                        ? "text-white"
                        : "text-[#060709]"
                    )}
                  >
                    {conv.name}
                  </span>
                  <span
                    className={cn(
                      "text-sm shrink-0",
                      selectedConversation.id === conv.id
                        ? "text-white"
                        : "text-[#6B7280]"
                    )}
                  >
                    {conv.time}
                  </span>
                </div>
                <p
                  className={cn(
                    "text-xs font-semibold truncate",
                    selectedConversation.id === conv.id
                      ? "text-white"
                      : "text-[#6B7280]"
                  )}
                >
                  {conv.lastMessage}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="p-4 border-b border-[#E5E5E5] flex items-center gap-3">
          <Avatar className="h-10 w-10 shrink-0 rounded-lg">
            <AvatarImage
              src={selectedConversation.avatar || "/placeholder.svg"}
            />
            <AvatarFallback>{selectedConversation.name[0]}</AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-semibold text-xl text-[#060709]">
              {selectedConversation.name}
            </h3>
            {selectedConversation.isOnline && (
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-[#00C05E] rounded-full" />
                <span className="text-xs font-semibold text-[#6B7280]">
                  Online
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {chatMessages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex items-end gap-2",
                msg.sender === "user" ? "justify-end" : "justify-start"
              )}
            >
              {msg.sender === "other" && (
                <Avatar className="h-10 w-10 shrink-0 rounded-lg">
                  <AvatarImage src={msg.avatar || "/placeholder.svg"} />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  "max-w-[70%] px-4 py-2 rounded-2xl text-sm",
                  msg.sender === "user"
                    ? "bg-[#060709] text-white rounded-br-md"
                    : "bg-[#F5F5F5] text-[#060709] rounded-bl-md"
                )}
              >
                {msg.content}
              </div>
              {msg.sender === "user" && (
                <Avatar className="h-10 w-10 shrink-0 rounded-lg">
                  <AvatarImage src="/admin-avatar.png" />
                  <AvatarFallback>AD</AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="p-4 border-t border-[#E5E5E5]">
          <div className="flex items-center gap-3 bg-[#F5F5F5] rounded-full px-4 py-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-[#6B7280]"
            >
              <Paperclip className="h-5 w-5" />
            </Button>
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message"
              className="flex-1 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 px-0"
            />
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-[#6B7280]"
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
