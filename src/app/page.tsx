import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { GlassCard } from "@/components/ui/glass-card"
import { ArrowRight, BrainCircuit, Mic2, BarChart3, Users, ChevronRight } from 'lucide-react'
import Image from 'next/image'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background dark aurora-bg overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-background/50 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-secondary p-1.5 shadow-[0_0_15px_-3px_hsl(var(--primary))]">
              <BrainCircuit className="h-full w-full text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">Ascend AI</span>
          </div>
          <div className="hidden space-x-8 md:flex">
            <Link href="#features" className="text-sm font-medium text-muted-foreground transition-colors hover:text-white">Features</Link>
            <Link href="#how-it-works" className="text-sm font-medium text-muted-foreground transition-colors hover:text-white">Process</Link>
            <Link href="#testimonials" className="text-sm font-medium text-muted-foreground transition-colors hover:text-white">Success Stories</Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" className="text-sm text-white hover:bg-white/5">Sign In</Button>
            </Link>
            <Link href="/onboarding">
              <Button className="rounded-full bg-primary text-white hover:bg-primary/90 shadow-[0_0_15px_-3px_hsl(var(--primary))]">
                Get Started <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32">
        <div className="container relative z-10 mx-auto px-6 text-center">
          <div className="mx-auto mb-6 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-sm">
            <span className="text-xs font-medium text-primary uppercase tracking-widest">Powered by Gemini 1.5</span>
          </div>
          <h1 className="mx-auto max-w-4xl text-5xl font-extrabold tracking-tight text-white md:text-7xl lg:text-8xl">
            Practice Interviews <br />
            <span className="text-gradient">Smarter, Not Harder</span>
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg text-muted-foreground md:text-xl">
            Master your next career move with realistic AI simulations, voice analysis, and personalized feedback tailored to your resume.
          </p>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/onboarding">
              <Button size="lg" className="h-14 rounded-full bg-primary px-8 text-lg font-semibold text-white hover:bg-primary/90 shadow-[0_0_20px_-5px_hsl(var(--primary))]">
                Start Interview Now
              </Button>
            </Link>
            <Link href="/demo">
              <Button size="lg" variant="outline" className="h-14 rounded-full border-white/10 bg-white/5 px-8 text-lg font-semibold text-white hover:bg-white/10">
                Watch Demo
              </Button>
            </Link>
          </div>
        </div>

        {/* Decorative Background Elements */}
        <div className="absolute top-1/2 left-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />
      </section>

      {/* Feature Section */}
      <section id="features" className="py-24">
        <div className="container mx-auto px-6">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold text-white md:text-5xl">Engineered for your success</h2>
            <p className="mt-4 text-muted-foreground">Comprehensive tools to elevate your professional presence.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: BrainCircuit, title: "AI Simulations", desc: "Realistic conversational flow that adapts to your responses in real-time." },
              { icon: BarChart3, title: "Smart Feedback", desc: "Granular scores on technical accuracy, behavioral alignment, and tone." },
              { icon: Mic2, title: "Voice Analysis", desc: "Detailed insights into pacing, clarity, and articulation using audio analysis." },
              { icon: Users, title: "Progress Tracking", desc: "Visualize your growth over time with historical performance metrics." }
            ].map((feature, i) => (
              <GlassCard key={i} className="p-8 text-center" glow>
                <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/20 text-primary">
                  <feature.icon className="h-7 w-7" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-white">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{feature.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section id="how-it-works" className="py-24 bg-white/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center justify-between gap-12 lg:flex-row">
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-white md:text-5xl">Your path to <span className="text-primary">Landing the Offer</span></h2>
              <div className="mt-10 space-y-8">
                {[
                  { step: "01", title: "Select your Role", desc: "Choose from 100+ specialized tracks or upload your custom job description." },
                  { step: "02", title: "Practice & Simulate", desc: "Engage in high-stakes mock interviews with our advanced AI agents." },
                  { step: "03", title: "Analyze Feedback", desc: "Review your performance with line-by-line critiques and ideal answers." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <span className="text-2xl font-bold text-primary/40">{item.step}</span>
                    <div>
                      <h4 className="text-xl font-bold text-white">{item.title}</h4>
                      <p className="mt-1 text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 relative">
              <div className="absolute -inset-4 rounded-3xl bg-primary/20 blur-2xl" />
              <GlassCard className="relative overflow-hidden aspect-video">
                <Image 
                  src="https://picsum.photos/seed/dashboard/800/600" 
                  alt="Dashboard Preview" 
                  width={800} 
                  height={600} 
                  className="object-cover opacity-80"
                  data-ai-hint="dashboard software"
                />
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <footer className="border-t border-white/10 py-20 text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-white">Ready to ascend?</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Join thousands of professionals securing roles at top-tier companies.</p>
          <div className="mt-10">
            <Link href="/onboarding">
              <Button size="lg" className="h-14 rounded-full bg-primary px-10 text-lg font-bold text-white shadow-[0_0_20px_-5px_hsl(var(--primary))]">
                Join Now for Free
              </Button>
            </Link>
          </div>
          <div className="mt-20 text-sm text-muted-foreground">
            © 2024 Ascend AI. All rights reserved. Built for future leaders.
          </div>
        </div>
      </footer>
    </div>
  )
}