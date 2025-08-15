import { Suspense } from "react"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { SkillsSection } from "@/components/skills-section"
import { ChatPreview } from "@/components/chat-preview"
import { ProfilesSection } from "@/components/profiles-section"
import { ReviewsSection } from "@/components/reviews-section"
import { LoadingSpinner } from "@/components/loading-spinner"

function SectionLoader() {
  return (
    <div className="flex items-center justify-center py-12">
      <LoadingSpinner />
    </div>
  )
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <SkillsSection />

        <section className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
            <article className="lg:col-span-2">
              <Suspense fallback={<SectionLoader />}>
                <ProfilesSection />
              </Suspense>
            </article>
            <aside className="lg:col-span-1">
              <Suspense fallback={<SectionLoader />}>
                <ChatPreview />
              </Suspense>
            </aside>
          </div>
        </section>

        <Suspense fallback={<SectionLoader />}>
          <ReviewsSection />
        </Suspense>
      </main>
    </div>
  )
}
