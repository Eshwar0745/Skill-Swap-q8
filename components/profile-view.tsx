"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { FollowButton } from "@/components/follow-button"
import { StarRating } from "@/components/star-rating"
import { ReviewCard } from "@/components/review-card"
import { Star, MapPin, Users, MessageCircle, Github, Linkedin, Globe, Calendar, Award, Settings } from "lucide-react"

// Mock user data - in a real app this would come from API/database
const currentUser = {
  id: 1,
  name: "Sarah Chen",
  avatar: "/woman-developer.png",
  coverImage: "/abstract-gradient.png",
  bio: "Full-stack developer with 8+ years of experience building scalable web applications. Passionate about teaching and mentoring others in the tech community. I love breaking down complex concepts into digestible lessons.",
  location: "San Francisco, CA",
  joinedDate: "March 2023",
  rating: 4.9,
  totalExchanges: 47,
  totalReviews: 23,
  skillsOffered: ["React", "Next.js", "TypeScript", "Node.js", "Python", "System Design"],
  skillsWanted: ["UI/UX Design", "Photography", "Spanish", "Data Science"],
  socialLinks: {
    github: "https://github.com/sarahchen",
    linkedin: "https://linkedin.com/in/sarahchen",
    website: "https://sarahchen.dev",
  },
  isFollowing: false,
  followerCount: 156,
  followingCount: 89,
}

const reviews = [
  {
    id: 1,
    name: "Mike Rodriguez",
    avatar: "/man-musician.png",
    rating: 5,
    comment:
      "Sarah is an incredible teacher! She helped me understand React concepts that I'd been struggling with for months. Her explanations are clear and she's very patient.",
    skill: "React Development",
    date: "2 weeks ago",
    skillProvider: "Sarah Chen",
  },
  {
    id: 2,
    name: "Emma Thompson",
    avatar: "/woman-marketer.png",
    rating: 5,
    comment:
      "Excellent mentor for TypeScript. Sarah provided practical examples and helped me implement best practices in my projects. Highly recommended!",
    skill: "TypeScript",
    date: "1 month ago",
    skillProvider: "Sarah Chen",
  },
  {
    id: 3,
    name: "David Kim",
    avatar: "/man-photographer.png",
    rating: 4,
    comment:
      "Great session on system design. Sarah explained complex architectural patterns in a way that was easy to understand and apply.",
    skill: "System Design",
    date: "2 months ago",
    skillProvider: "Sarah Chen",
  },
]

export function ProfileView() {
  const [isFollowing, setIsFollowing] = useState(currentUser.isFollowing)
  const [followerCount, setFollowerCount] = useState(currentUser.followerCount)

  const handleFollowToggle = () => {
    setIsFollowing(!isFollowing)
    setFollowerCount((prev) => (isFollowing ? prev - 1 : prev + 1))
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Cover Photo & Profile Header */}
      <Card className="mb-6 overflow-hidden bg-background border-border">
        {/* Cover Image */}
        <div className="relative h-48 sm:h-64 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20">
          <img src={currentUser.coverImage || "/placeholder.svg"} alt="Cover" className="w-full h-full object-cover" />
          <div className="absolute top-4 right-4">
            <Button variant="outline" size="sm" className="bg-background/80 backdrop-blur-sm">
              <Settings className="h-4 w-4 mr-2" />
              Edit Profile
            </Button>
          </div>
        </div>

        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-6">
            {/* Avatar */}
            <div className="relative -mt-16 sm:-mt-20">
              <Avatar className="h-24 w-24 sm:h-32 sm:w-32 border-4 border-background">
                <AvatarImage src={currentUser.avatar || "/placeholder.svg"} alt={currentUser.name} />
                <AvatarFallback className="text-2xl">
                  {currentUser.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
            </div>

            {/* Profile Info */}
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">{currentUser.name}</h1>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      <span>{currentUser.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>Joined {currentUser.joinedDate}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{currentUser.rating}</span>
                      <span className="text-muted-foreground">({currentUser.totalReviews} reviews)</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span className="font-medium">{currentUser.totalExchanges}</span>
                      <span className="text-muted-foreground">exchanges</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Award className="h-4 w-4" />
                      <span className="font-medium">{followerCount}</span>
                      <span className="text-muted-foreground">followers</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Message
                  </Button>
                  <FollowButton isFollowing={isFollowing} onToggle={handleFollowToggle} />
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* About Section */}
          <Card className="bg-background border-border">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">About</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">{currentUser.bio}</p>

              {/* Social Links */}
              <div className="flex gap-4">
                <Button variant="outline" size="sm" className="bg-transparent">
                  <Github className="h-4 w-4 mr-2" />
                  GitHub
                </Button>
                <Button variant="outline" size="sm" className="bg-transparent">
                  <Linkedin className="h-4 w-4 mr-2" />
                  LinkedIn
                </Button>
                <Button variant="outline" size="sm" className="bg-transparent">
                  <Globe className="h-4 w-4 mr-2" />
                  Website
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Reviews Section */}
          <Card className="bg-background border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-foreground">Reviews ({currentUser.totalReviews})</h2>
                <div className="flex items-center gap-2">
                  <StarRating rating={currentUser.rating} size="sm" />
                  <span className="text-sm font-medium">{currentUser.rating}</span>
                </div>
              </div>

              <div className="space-y-4">
                {reviews.map((review, index) => (
                  <div key={review.id}>
                    <ReviewCard review={review} />
                    {index < reviews.length - 1 && <Separator className="mt-4" />}
                  </div>
                ))}
              </div>

              <div className="text-center mt-6">
                <Button variant="outline" className="bg-transparent">
                  View All Reviews
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Skills Offered */}
          <Card className="bg-background border-border">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Skills Offered</h3>
              <div className="flex flex-wrap gap-2">
                {currentUser.skillsOffered.map((skill) => (
                  <Badge key={skill} className="bg-primary/10 text-primary hover:bg-primary/20 cursor-pointer">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Skills Wanted */}
          <Card className="bg-background border-border">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Looking to Learn</h3>
              <div className="flex flex-wrap gap-2">
                {currentUser.skillsWanted.map((skill) => (
                  <Badge
                    key={skill}
                    variant="outline"
                    className="border-accent text-accent hover:bg-accent/10 cursor-pointer"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card className="bg-background border-border">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Response Rate</span>
                  <span className="font-medium">98%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Avg Response Time</span>
                  <span className="font-medium">2 hours</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Success Rate</span>
                  <span className="font-medium">96%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
