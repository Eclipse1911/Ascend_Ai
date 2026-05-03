"use client"

import { GlassCard } from "@/components/ui/glass-card"
import { Button } from "@/components/ui/button"
import { BrainCircuit, Play, History, TrendingUp, Target, Plus, Search, Calendar, ChevronRight, BarChart } from "lucide-react"
import Link from "next/link"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"

const chartData = [
  { day: 'Mon', score: 65 },
  { day: 'Tue', score: 72 },
  { day: 'Wed', score: 68 },
  { day: 'Thu', score: 85 },
  { day: 'Fri', score: 82 },
  { day: 'Sat', score: 91 },
  { day: 'Sun', score: 88 },
]

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background dark aurora-bg flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 hidden md:flex flex-col bg-background/50 backdrop-blur-md">
        <div className="p-6 flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary p-1.5">
            <BrainCircuit className="h-full w-full text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">Ascend AI</span>
        </div>
        <nav className="flex-1 px-4 py-8 space-y-2">
          {[
            { icon: BarChart, label: "Overview", active: true },
            { icon: History, label: "Interviews", active: false },
            { icon: Target, label: "Skill Tracks", active: false },
            { icon: Calendar, label: "Schedule", active: false },
          ].map((item, i) => (
            <button 
              key={i} 
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${item.active ? 'bg-primary text-white shadow-[0_0_15px_-3px_hsl(var(--primary))]' : 'text-muted-foreground hover:text-white hover:bg-white/5'}`}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="p-6">
          <GlassCard className="p-4 text-center">
            <div className="text-[10px] font-bold text-primary uppercase mb-2">Upgrade to Pro</div>
            <p className="text-xs text-muted-foreground mb-4">Unlimited mock interviews and resume analysis.</p>
            <Button size="sm" className="w-full rounded-lg bg-white/10 text-white hover:bg-white/20">Go Pro</Button>
          </GlassCard>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-12 overflow-y-auto no-scrollbar">
        <div className="container mx-auto max-w-5xl">
          <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <div>
              <h1 className="text-3xl font-bold text-white">Welcome back, Alex</h1>
              <p className="text-muted-foreground mt-1">Ready to level up your career today?</p>
            </div>
            <Link href="/onboarding">
              <Button className="rounded-full bg-primary px-6 h-12 text-white shadow-[0_0_20px_-5px_hsl(var(--primary))]">
                <Plus className="mr-2 h-5 w-5" /> Start New Interview
              </Button>
            </Link>
          </header>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { label: "Interviews", value: "12", sub: "+2 this week", icon: Play },
              { label: "Avg. Score", value: "78%", sub: "Top 15% of peers", icon: TrendingUp },
              { label: "Study Hours", value: "24h", sub: "3.5h today", icon: Clock },
              { label: "Skill Tracks", value: "4", sub: "2 nearly complete", icon: Target },
            ].map((stat, i) => (
              <GlassCard key={i} className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <stat.icon className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">{stat.sub}</span>
                </div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
              </GlassCard>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Chart Area */}
            <GlassCard className="lg:col-span-2 p-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold text-white">Performance Trend</h3>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="h-8 rounded-lg text-[10px] border-white/10 text-white">Weekly</Button>
                  <Button size="sm" variant="outline" className="h-8 rounded-lg text-[10px] border-white/10 text-muted-foreground">Monthly</Button>
                </div>
              </div>
              <div className="h-[300px] w-full">
                <ChartContainer config={{
                  score: { label: "Score", color: "hsl(var(--primary))" }
                }}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 12}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 12}} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line 
                      type="monotone" 
                      dataKey="score" 
                      stroke="hsl(var(--primary))" 
                      strokeWidth={3} 
                      dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 4 }}
                      activeDot={{ r: 6, strokeWidth: 0 }}
                    />
                  </LineChart>
                </ChartContainer>
              </div>
            </GlassCard>

            {/* Recent History */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white px-2">Recent Sessions</h3>
              <div className="space-y-4">
                {[
                  { title: "Senior Frontend Engineer", date: "Jan 23", score: 84 },
                  { title: "Product Strategy", date: "Jan 21", score: 68 },
                  { title: "Backend Systems", date: "Jan 19", score: 72 },
                ].map((session, i) => (
                  <GlassCard key={i} className="p-4 hover:bg-white/10 cursor-pointer group transition-colors">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-bold text-white group-hover:text-primary transition-colors">{session.title}</div>
                        <div className="text-[10px] text-muted-foreground mt-1">{session.date} • Behavioral</div>
                      </div>
                      <div className="text-right">
                        <div className={`text-lg font-bold ${session.score >= 80 ? 'text-green-500' : 'text-white'}`}>{session.score}</div>
                        <div className="text-[8px] text-muted-foreground uppercase">Score</div>
                      </div>
                    </div>
                  </GlassCard>
                ))}
                <Button variant="ghost" className="w-full text-xs text-muted-foreground hover:text-white">
                  View Full History <ChevronRight className="ml-1 h-3 w-3" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

function Clock(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}