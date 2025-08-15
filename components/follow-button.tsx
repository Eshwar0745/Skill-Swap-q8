"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { UserPlus, UserCheck } from "lucide-react"

interface FollowButtonProps {
  isFollowing: boolean
  onToggle: () => void
}

export function FollowButton({ isFollowing, onToggle }: FollowButtonProps) {
  const [isLoading, setIsLoading] = useState(false)

  const handleClick = async () => {
    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))
    onToggle()
    setIsLoading(false)
  }

  return (
    <Button
      variant={isFollowing ? "outline" : "default"}
      onClick={handleClick}
      disabled={isLoading}
      className={isFollowing ? "bg-transparent" : "bg-secondary hover:bg-secondary/90 text-secondary-foreground"}
    >
      {isLoading ? (
        <div className="h-4 w-4 mr-2 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : isFollowing ? (
        <UserCheck className="h-4 w-4 mr-2" />
      ) : (
        <UserPlus className="h-4 w-4 mr-2" />
      )}
      {isFollowing ? "Following" : "Follow"}
    </Button>
  )
}
