import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star, MapPin, Users, MessageCircle } from "lucide-react"

interface Profile {
  id: number
  name: string
  avatar: string
  bio: string
  skillsOffered: string[]
  skillsWanted: string[]
  rating: number
  exchanges: number
  location: string
}

interface ProfileCardProps {
  profile: Profile
}

export function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-background border-border">
      <CardContent className="p-6">
        <div className="flex items-start gap-4 mb-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={profile.avatar || "/placeholder.svg"} alt={profile.name} />
            <AvatarFallback className="text-lg">
              {profile.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1">
            <h3 className="text-xl font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
              {profile.name}
            </h3>

            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span>{profile.rating}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                <span>{profile.exchanges} exchanges</span>
              </div>
            </div>

            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>{profile.location}</span>
            </div>
          </div>
        </div>

        <p className="text-muted-foreground mb-4 leading-relaxed">{profile.bio}</p>

        <div className="space-y-3 mb-6">
          <div>
            <p className="text-sm font-medium text-foreground mb-2">Skills Offered:</p>
            <div className="flex flex-wrap gap-2">
              {profile.skillsOffered.map((skill) => (
                <Badge key={skill} className="bg-primary/10 text-primary hover:bg-primary/20">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-foreground mb-2">Looking to Learn:</p>
            <div className="flex flex-wrap gap-2">
              {profile.skillsWanted.map((skill) => (
                <Badge key={skill} variant="outline" className="border-accent text-accent">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <Button className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
            <MessageCircle className="h-4 w-4 mr-2" />
            Connect
          </Button>
          <Button variant="outline" className="flex-1 bg-transparent">
            Follow
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
