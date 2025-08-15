import { SignupForm } from "@/components/signup-form"
import { Navbar } from "@/components/navbar"
import { MobileNav } from "@/components/mobile-nav"

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary/5 via-background to-accent/5">
      <Navbar />
      <div className="pt-16 min-h-screen flex items-center justify-center p-4 pb-20 md:pb-4">
        <div className="w-full max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left side - Welcome section */}
            <div className="hidden lg:flex flex-col justify-center space-y-8 px-8">
              <div className="space-y-6">
                <div className="w-16 h-16 bg-gradient-to-br from-secondary to-accent rounded-2xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
                    />
                  </svg>
                </div>
                <div className="space-y-4">
                  <h1 className="text-4xl font-bold text-foreground leading-tight">Join SkillBridge</h1>
                  <p className="text-xl text-muted-foreground leading-relaxed">Start trading skills today.</p>
                  <p className="text-muted-foreground leading-relaxed">
                    Create your account and connect with a community of learners and teachers ready to share their
                    expertise.
                  </p>
                </div>
              </div>

              {/* Decorative illustration */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-secondary/20 via-accent/20 to-primary/20 rounded-3xl blur-3xl"></div>
                <div className="relative bg-card/50 backdrop-blur-sm rounded-3xl p-8 border border-border/50">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="h-8 bg-gradient-to-br from-secondary/30 to-secondary/10 rounded-lg"></div>
                      <div className="h-6 bg-gradient-to-br from-accent/20 to-accent/10 rounded-md"></div>
                    </div>
                    <div className="space-y-3">
                      <div className="h-8 bg-gradient-to-br from-accent/30 to-accent/10 rounded-lg"></div>
                      <div className="h-6 bg-gradient-to-br from-primary/20 to-primary/10 rounded-md"></div>
                    </div>
                  </div>
                  <div className="mt-4 space-y-2">
                    <div className="h-3 bg-muted/50 rounded-full w-5/6"></div>
                    <div className="h-3 bg-muted/30 rounded-full w-2/3"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side - Signup form */}
            <div className="w-full max-w-md mx-auto lg:mx-0">
              <SignupForm />
            </div>
          </div>
        </div>
      </div>
      <MobileNav />
    </div>
  )
}
