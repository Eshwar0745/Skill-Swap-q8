import { ProfileView } from "@/components/profile-view"
import { Navbar } from "@/components/navbar"
import { MobileNav } from "@/components/mobile-nav"

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-16 pb-20 md:pb-4">
        <ProfileView />
      </div>
      <MobileNav />
    </div>
  )
}
