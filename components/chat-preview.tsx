import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Clock } from "lucide-react"

const recentChats = [
  {
    id: 1,
    name: "Sarah Chen",
    avatar: "/woman-developer.png",
    lastMessage: "Great! When can we start the React lessons?",
    time: "2m ago",
    skill: "Web Development",
    unread: 2,
  },
  {
    id: 2,
    name: "Mike Rodriguez",
    avatar: "/man-musician.png",
    lastMessage: "I can teach you guitar basics this weekend",
    time: "1h ago",
    skill: "Guitar Lessons",
    unread: 0,
  },
  {
    id: 3,
    name: "Emma Thompson",
    avatar: "/woman-marketer.png",
    lastMessage: "Let me share some SEO resources with you",
    time: "3h ago",
    skill: "Digital Marketing",
    unread: 1,
  },
  {
    id: 4,
    name: "David Kim",
    avatar: "/man-photographer.png",
    lastMessage: "Perfect! I'll bring my camera equipment",
    time: "1d ago",
    skill: "Photography",
    unread: 0,
  },
]

export function ChatPreview() {
  return (
    <Card className="bg-background border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <MessageCircle className="h-5 w-5 text-primary" />
          Recent Messages
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {recentChats.map((chat) => (
          <div
            key={chat.id}
            className="flex items-start gap-3 p-3 rounded-lg hover:bg-card transition-colors cursor-pointer group"
          >
            <div className="relative">
              <Avatar className="h-10 w-10">
                <AvatarImage src={chat.avatar || "/placeholder.svg"} alt={chat.name} />
                <AvatarFallback>
                  {chat.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              {chat.unread > 0 && (
                <div className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {chat.unread}
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                  {chat.name}
                </p>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {chat.time}
                </div>
              </div>

              <p className="text-sm text-muted-foreground truncate mb-2">{chat.lastMessage}</p>

              <Badge variant="outline" className="text-xs">
                {chat.skill}
              </Badge>
            </div>
          </div>
        ))}

        <div className="text-center pt-4">
          <button className="text-sm text-primary hover:text-primary/80 font-medium">View All Messages</button>
        </div>
      </CardContent>
    </Card>
  )
}
