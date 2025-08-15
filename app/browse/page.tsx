import { BrowseSkills } from "@/components/browse-skills"
import { Navbar } from "@/components/navbar"
import { MobileNav } from "@/components/mobile-nav"

export default function BrowsePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-16 pb-20 md:pb-4">
        <BrowseSkills />
      </div>
      <MobileNav />
    </div>
  )
}
