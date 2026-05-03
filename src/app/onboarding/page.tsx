"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { GlassCard } from "@/components/ui/glass-card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ArrowRight, Briefcase, GraduationCap, Laptop, Sparkles, User, Code, Palette, Megaphone } from "lucide-react"

const STEPS = ["Role", "Level", "Type"]

const ROLES = [
  { id: "software", title: "Software Engineer", icon: Code, desc: "Frontend, Backend, Fullstack" },
  { id: "product", title: "Product Manager", icon: Laptop, desc: "Strategy, Execution, Metrics" },
  { id: "design", title: "UX/UI Designer", icon: Palette, desc: "Visual, Research, Interaction" },
  { id: "marketing", title: "Marketing", icon: Megaphone, desc: "Growth, Content, Performance" },
]

const LEVELS = [
  { id: "junior", title: "Entry Level", icon: GraduationCap, desc: "0-2 years experience" },
  { id: "mid", title: "Mid-Level", icon: User, desc: "2-5 years experience" },
  { id: "senior", title: "Senior", icon: Briefcase, desc: "5+ years experience" },
]

const TYPES = [
  { id: "behavioral", title: "Behavioral", icon: Sparkles, desc: "Soft skills and culture fit" },
  { id: "technical", title: "Technical", icon: Code, desc: "Hard skills and knowledge" },
]

export default function OnboardingPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const [selection, setSelection] = useState<Record<string, string>>({})

  const handleSelect = (key: string, id: string) => {
    setSelection(prev => ({ ...prev, [key]: id }))
    if (currentStep < STEPS.length - 1) {
      setTimeout(() => setCurrentStep(prev => prev + 1), 300)
    }
  }

  const handleFinish = () => {
    // Navigate to interview with state
    const params = new URLSearchParams(selection)
    router.push(`/interview?${params.toString()}`)
  }

  return (
    <div className="min-h-screen bg-background dark aurora-bg flex flex-col p-6">
      <div className="container mx-auto max-w-4xl flex-1 flex flex-col">
        {/* Header */}
        <div className="py-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-white">Setup your simulation</h2>
            <span className="text-sm font-medium text-muted-foreground">Step {currentStep + 1} of {STEPS.length}</span>
          </div>
          <Progress value={((currentStep + 1) / STEPS.length) * 100} className="h-1 bg-white/5" />
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col justify-center py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-white mb-4">
              {currentStep === 0 && "What role are you targeting?"}
              {currentStep === 1 && "What is your experience level?"}
              {currentStep === 2 && "Select your interview focus"}
            </h1>
            <p className="text-muted-foreground">This helps us tailor the difficulty and focus of questions.</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {(currentStep === 0 ? ROLES : currentStep === 1 ? LEVELS : TYPES).map((item) => (
              <GlassCard
                key={item.id}
                onClick={() => handleSelect(STEPS[currentStep].toLowerCase(), item.id)}
                className={`group cursor-pointer p-6 hover:bg-white/10 ${selection[STEPS[currentStep].toLowerCase()] === item.id ? 'ring-2 ring-primary border-transparent bg-white/10' : ''}`}
                glow={selection[STEPS[currentStep].toLowerCase()] === item.id}
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="py-12 border-t border-white/10 flex justify-between items-center">
          <Button 
            variant="ghost" 
            className="text-white hover:bg-white/5"
            onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
            disabled={currentStep === 0}
          >
            Back
          </Button>
          
          {currentStep === STEPS.length - 1 ? (
            <Button 
              className="rounded-full bg-primary text-white hover:bg-primary/90 px-8 py-6 h-auto text-lg shadow-[0_0_20px_-5px_hsl(var(--primary))]"
              onClick={handleFinish}
              disabled={!selection[STEPS[currentStep].toLowerCase()]}
            >
              Start Interview <Sparkles className="ml-2 h-5 w-5" />
            </Button>
          ) : (
            <div className="w-24"></div>
          )}
        </div>
      </div>
    </div>
  )
}