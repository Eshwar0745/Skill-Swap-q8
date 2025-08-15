import { LoginForm } from "@/components/login-form"
import { Navbar } from "@/components/navbar"
import { MobileNav } from "@/components/mobile-nav"

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <Navbar />
      <div className="pt-16 min-h-screen flex items-center justify-center p-4 pb-20 md:pb-4">
        <div className="w-full max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left side - Welcome section */}
            <div className="hidden lg:flex flex-col justify-center space-y-8 px-8">
              <div className="space-y-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div className="space-y-4">
                  <h1 className="text-4xl font-bold text-foreground leading-tight">Welcome back</h1>
                  <p className="text-xl text-muted-foreground leading-relaxed">Trade skills, not money.</p>
                  <p className="text-muted-foreground leading-relaxed">
                    Connect with talented individuals in your community and exchange skills to grow together.
                  </p>
                </div>
              </div>

              {/* Decorative illustration */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 rounded-3xl blur-3xl"></div>
                <div className="relative bg-card/50 backdrop-blur-sm rounded-3xl p-8 border border-border/50">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="h-12 bg-gradient-to-br from-primary/30 to-primary/10 rounded-xl"></div>
                    <div className="h-12 bg-gradient-to-br from-secondary/30 to-secondary/10 rounded-xl"></div>
                    <div className="h-12 bg-gradient-to-br from-accent/30 to-accent/10 rounded-xl"></div>
                  </div>
                  <div className="mt-4 space-y-2">
                    <div className="h-3 bg-muted/50 rounded-full w-3/4"></div>
                    <div className="h-3 bg-muted/30 rounded-full w-1/2"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side - Login form */}
            <div className="w-full max-w-md mx-auto lg:mx-0">
              <LoginForm />
            </div>
          </div>
        </div>
      </div>
      <MobileNav />
    </div>
  )
}
