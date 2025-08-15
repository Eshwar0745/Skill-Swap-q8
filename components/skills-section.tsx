import { Button } from "@/components/ui/button"
import { SkillCard } from "@/components/skill-card"

const skills = [
  {
    id: 1,
    name: "Web Development",
    category: "Technology",
    offeredBy: "Sarah Chen",
    rating: 4.9,
    avatar: "/woman-developer.png",
    description: "Learn modern React, Next.js, and TypeScript development",
    tags: ["React", "Next.js", "TypeScript"],
  },
  {
    id: 2,
    name: "Guitar Lessons",
    category: "Music",
    offeredBy: "Mike Rodriguez",
    rating: 4.8,
    avatar: "/man-musician.png",
    description: "Acoustic and electric guitar for beginners to intermediate",
    tags: ["Acoustic", "Electric", "Music Theory"],
  },
  {
    id: 3,
    name: "Digital Marketing",
    category: "Business",
    offeredBy: "Emma Thompson",
    rating: 4.7,
    avatar: "/woman-marketer.png",
    description: "SEO, social media marketing, and content strategy",
    tags: ["SEO", "Social Media", "Content"],
  },
  {
    id: 4,
    name: "Photography",
    category: "Creative",
    offeredBy: "David Kim",
    rating: 4.9,
    avatar: "/man-photographer.png",
    description: "Portrait and landscape photography techniques",
    tags: ["Portrait", "Landscape", "Editing"],
  },
  {
    id: 5,
    name: "Spanish Language",
    category: "Language",
    offeredBy: "Maria Garcia",
    rating: 4.8,
    avatar: "/woman-teacher-classroom.png",
    description: "Conversational Spanish for beginners and intermediate",
    tags: ["Conversation", "Grammar", "Culture"],
  },
  {
    id: 6,
    name: "Cooking",
    category: "Lifestyle",
    offeredBy: "Chef Antonio",
    rating: 4.9,
    avatar: "/chef-cooking.png",
    description: "Italian cuisine and pasta making techniques",
    tags: ["Italian", "Pasta", "Techniques"],
  },
]

export function SkillsSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Discover Amazing Skills</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse through hundreds of skills offered by our community members. Find exactly what you want to learn.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="px-8 py-3 bg-transparent">
            View All Skills
          </Button>
        </div>
      </div>
    </section>
  )
}
