import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star, Clock } from "lucide-react"

interface Review {
  id: number
  name: string
  avatar: string
  rating: number
  comment: string
  skill: string
  date: string
  skillProvider: string
}

interface ReviewCardProps {
  review: Review
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-background border-border">
      <CardContent className="p-6">
        <div className="flex items-start gap-4 mb-4">
          <Avatar className="h-12 w-12">
            <AvatarImage src={review.avatar || "/placeholder.svg"} alt={review.name} />
            <AvatarFallback>
              {review.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1">
            <h4 className="font-semibold text-foreground mb-1">{review.name}</h4>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                {review.date}
              </div>
            </div>
          </div>
        </div>

        <p className="text-muted-foreground mb-4 leading-relaxed">"{review.comment}"</p>

        <div className="flex items-center justify-between">
          <Badge variant="secondary" className="bg-secondary/10 text-secondary">
            {review.skill}
          </Badge>
          <p className="text-xs text-muted-foreground">with {review.skillProvider}</p>
        </div>
      </CardContent>
    </Card>
  )
}
