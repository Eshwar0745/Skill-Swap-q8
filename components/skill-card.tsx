import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star, MessageCircle } from "lucide-react"

interface Skill {
  id: number
  name: string
  category: string
  offeredBy: string
  rating: number
  avatar: string
  description: string
  tags: string[]
}

interface SkillCardProps {
  skill: Skill
}

export function SkillCard({ skill }: SkillCardProps) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-background border-border">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <Badge variant="secondary" className="bg-secondary/10 text-secondary hover:bg-secondary/20">
            {skill.category}
          </Badge>
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{skill.rating}</span>
          </div>
        </div>

        <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
          {skill.name}
        </h3>

        <p className="text-muted-foreground mb-4 line-clamp-2">{skill.description}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          {skill.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="flex items-center gap-3 mb-4">
          <Avatar className="h-8 w-8">
            <AvatarImage src={skill.avatar || "/placeholder.svg"} alt={skill.offeredBy} />
            <AvatarFallback>
              {skill.offeredBy
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium text-foreground">{skill.offeredBy}</p>
            <p className="text-xs text-muted-foreground">Skill Provider</p>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-0">
        <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
          <MessageCircle className="h-4 w-4 mr-2" />
          Connect
        </Button>
      </CardFooter>
    </Card>
  )
}
