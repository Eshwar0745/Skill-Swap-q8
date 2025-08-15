import { cn } from "@/lib/utils"

interface StatusIndicatorProps {
  isOnline: boolean
  className?: string
}

export function StatusIndicator({ isOnline, className }: StatusIndicatorProps) {
  return (
    <div
      className={cn(
        "h-3 w-3 rounded-full border-2 border-background",
        isOnline ? "bg-green-500" : "bg-gray-400",
        className,
      )}
    />
  )
}
