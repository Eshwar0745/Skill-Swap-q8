import { PostSkillForm } from "@/components/post-skill-form"
import { Navbar } from "@/components/navbar"
import { MobileNav } from "@/components/mobile-nav"

export default function PostSkillPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-16 pb-20 md:pb-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Share Your Skill</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Help others learn by sharing your expertise. Create a skill listing and connect with eager learners in
              your community.
            </p>
          </div>

          <PostSkillForm />
        </div>
      </div>
      <MobileNav />
    </div>
  )
}
