"use client"

import { useState } from "react"
import { ConversationList } from "@/components/conversation-list"
import { ChatView } from "@/components/chat-view"
import { EmptyState } from "@/components/empty-state"
import { conversations } from "@/mocks/conversations"
import { MessageCircle } from "lucide-react"

export function MessagesView() {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null)
  const [isMobileView, setIsMobileView] = useState(false)

  const currentConversation = selectedConversation ? conversations.find((c) => c.id === selectedConversation) : null

  return (
    <div className="flex h-[calc(100vh-4rem)] bg-background">
      {/* Conversation List - Hidden on mobile when chat is open */}
      <div
        className={`w-full md:w-80 border-r border-border ${isMobileView && selectedConversation ? "hidden md:block" : "block"}`}
      >
        <ConversationList
          conversations={conversations}
          selectedId={selectedConversation}
          onSelect={(id) => {
            setSelectedConversation(id)
            setIsMobileView(true)
          }}
        />
      </div>

      {/* Chat View */}
      <div className={`flex-1 ${!selectedConversation && !isMobileView ? "hidden md:flex" : "flex"}`}>
        {currentConversation ? (
          <ChatView
            conversation={currentConversation}
            onBack={() => {
              setIsMobileView(false)
              setSelectedConversation(null)
            }}
          />
        ) : (
          <EmptyState
            icon={MessageCircle}
            title="Select a conversation"
            description="Choose a conversation from the list to start messaging"
          />
        )}
      </div>
    </div>
  )
}
