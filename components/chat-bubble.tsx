"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  senderId: string
  content: string
  timestamp: string
  type: "text" | "image" | "file"
}

interface ChatBubbleProps {
  message: Message
  isOwn: boolean
  avatar: string
}

export function ChatBubble({ message, isOwn, avatar }: ChatBubbleProps) {
  return (
    <div className={cn("flex gap-3", isOwn && "flex-row-reverse")}>
      {!isOwn && (
        <Avatar className="h-8 w-8">
          <AvatarImage src={avatar || "/placeholder.svg"} />
          <AvatarFallback>U</AvatarFallback>
        </Avatar>
      )}

      <div className={cn("flex flex-col", isOwn && "items-end")}>
        <div
          className={cn(
            "max-w-xs lg:max-w-md px-4 py-2 rounded-2xl",
            isOwn ? "bg-primary text-primary-foreground rounded-br-md" : "bg-card text-card-foreground rounded-bl-md",
          )}
        >
          <p className="text-sm">{message.content}</p>
        </div>

        <span className="text-xs text-muted-foreground mt-1 px-2">{message.timestamp}</span>
      </div>
    </div>
  )
}
