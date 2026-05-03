"use client"

import { GlassCard } from "@/components/ui/glass-card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { CheckCircle2, XCircle, Sparkles, ArrowRight, TrendingUp, Award, Clock, FileText } from "lucide-react"
import Link from "next/link"

export default function FeedbackPage() {
  // Mock feedback data
  const feedback = {
    score: 84,
    strengths: ["Clear articulation of technical concepts", "Strong use of the STAR method", "Confidence in voice and delivery"],
    weaknesses: ["Could be more concise in behavioral answers", "Missed opportunity to ask clarifying questions"],
    items: [
      {
        q: "Tell me about a time you handled a difficult technical challenge.",
        r: "I once had a bug in our production database and spent 3 days fixing it by trial and error...",
        ideal: "In a production database crisis, I first isolated the impact, then followed our incident protocols to rollback to the last stable state while investigating the root cause in staging.",
        tip: "Focus more on the process and teamwork rather than just the individual struggle."
      }
    ]
  }

  return (
    <div className="min-h-screen bg-background dark aurora-bg p-6 lg:p-12">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-2">
              <Award className="h-3 w-3" /> Analysis Complete
            </div>
            <h1 className="text-4xl font-bold text-white">Interview Feedback</h1>
            <p className="text-muted-foreground mt-1">Session ended Jan 24, 2024 • 14 minutes</p>
          </div>
          <div className="flex gap-4">
            <Link href="/dashboard">
              <Button variant="outline" className="rounded-full border-white/10 text-white hover:bg-white/5">Back to Dashboard</Button>
            </Link>
            <Link href="/onboarding">
              <Button className="rounded-full bg-primary text-white shadow-[0_0_20px_-5px_hsl(var(--primary))]">Try Again</Button>
            </Link>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Score & Summary */}
          <div className="lg:col-span-2 space-y-8">
            <GlassCard className="p-8">
              <div className="flex flex-col md:flex-row items-center gap-12">
                <div className="relative h-48 w-48 shrink-0">
                  <svg className="h-full w-full" viewBox="0 0 100 100">
                    <circle 
                      cx="50" cy="50" r="45" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="6" 
                      className="text-white/5"
                    />
                    <circle 
                      cx="50" cy="50" r="45" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="6" 
                      strokeDasharray={`${282 * (feedback.score / 100)} 282`}
                      strokeLinecap="round"
                      className="text-primary drop-shadow-[0_0_8px_hsl(var(--primary))]"
                      transform="rotate(-90 50 50)"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-5xl font-extrabold text-white">{feedback.score}</span>
                    <span className="text-xs font-medium text-muted-foreground uppercase">Score</span>
                  </div>
                </div>
                <div className="flex-1 space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Excellent performance!</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      You showed strong command over the technical requirements. Focus on tightening your behavioral narratives to reach the top 5% of candidates.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                      <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">Clarity</div>
                      <div className="text-xl font-bold text-white">High</div>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                      <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">Tone</div>
                      <div className="text-xl font-bold text-white">Confident</div>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>

            <h3 className="text-2xl font-bold text-white px-2">Detailed Breakdown</h3>
            <div className="space-y-6">
              {feedback.items.map((item, idx) => (
                <GlassCard key={idx} className="p-8 space-y-6">
                  <div className="flex gap-4">
                    <div className="h-8 w-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 text-muted-foreground">01</div>
                    <h4 className="text-xl font-bold text-white">{item.q}</h4>
                  </div>
                  
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-3">
                      <span className="text-xs font-bold uppercase text-muted-foreground">Your Answer</span>
                      <div className="p-4 rounded-xl bg-white/5 text-sm text-white/80 italic leading-relaxed">"{item.r}"</div>
                    </div>
                    <div className="space-y-3">
                      <span className="text-xs font-bold uppercase text-primary">Ideal Answer</span>
                      <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 text-sm text-white/90 leading-relaxed">
                        {item.ideal}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3 items-start p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-500">
                    <Sparkles className="h-5 w-5 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-sm">Actionable Tip:</span>
                      <p className="text-sm opacity-90">{item.tip}</p>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* Sidebar Strengths/Weaknesses */}
          <div className="space-y-8">
            <GlassCard className="p-6">
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-500" /> Strengths
              </h3>
              <div className="space-y-4">
                {feedback.strengths.map((s, i) => (
                  <div key={i} className="flex gap-3 text-sm text-white/80">
                    <div className="h-1.5 w-1.5 rounded-full bg-green-500 mt-2 shrink-0" />
                    {s}
                  </div>
                ))}
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <XCircle className="h-5 w-5 text-amber-500" /> Areas to Improve
              </h3>
              <div className="space-y-4">
                {feedback.weaknesses.map((w, i) => (
                  <div key={i} className="flex gap-3 text-sm text-white/80">
                    <div className="h-1.5 w-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                    {w}
                  </div>
                ))}
              </div>
            </GlassCard>

            <GlassCard className="p-6 text-center">
              <TrendingUp className="h-10 w-10 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">Next Steps</h3>
              <p className="text-xs text-muted-foreground mb-6">Based on your performance, we recommend focusing on 'System Design' for your next session.</p>
              <Button className="w-full rounded-full bg-primary/20 border border-primary/30 text-primary hover:bg-primary/30">
                View Learning Path
              </Button>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  )
}