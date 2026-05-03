"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { GlassCard } from "@/components/ui/glass-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { BrainCircuit, Mic2, Send, StopCircle, Clock, Volume2, ShieldAlert } from "lucide-react"
import { aiInterviewSimulation } from "@/ai/flows/ai-interview-simulation"

type Message = {
  role: 'ai' | 'user'
  content: string
  timestamp: Date
}

export default function InterviewPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const role = searchParams.get('role') || 'Software Engineer'
  const experience = searchParams.get('level') || 'Junior'
  const type = searchParams.get('type') || 'Behavioral'

  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isThinking, setIsThinking] = useState(false)
  const [timer, setTimer] = useState(0)
  const [isInterviewRunning, setIsInterviewRunning] = useState(true)
  const chatEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Initial Question
    startSimulation()
  }, [])

  useEffect(() => {
    let interval: any
    if (isInterviewRunning) {
      interval = setInterval(() => setTimer(t => t + 1), 1000)
    }
    return () => clearInterval(interval)
  }, [isInterviewRunning])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isThinking])

  const startSimulation = async () => {
    setIsThinking(true)
    try {
      const response = await aiInterviewSimulation({ role, experienceLevel: experience, interviewType: type })
      setMessages([{ role: 'ai', content: response.question, timestamp: new Date() }])
    } catch (error) {
      console.error(error)
    } finally {
      setIsThinking(false)
    }
  }

  const handleSend = async () => {
    if (!input.trim() || isThinking) return

    const userMsg: Message = { role: 'user', content: input, timestamp: new Date() }
    setMessages(prev => [...prev, userMsg])
    setInput("")
    setIsThinking(true)

    // Simulate flow logic: in a real app we'd pass history to get next question or finalize
    // Here we'll just get another question for the demo, or end if 3 messages reached
    try {
      if (messages.length >= 5) {
        setIsInterviewRunning(false)
        setMessages(prev => [...prev, { role: 'ai', content: "Thank you for these insights. This concludes our mock interview. Generating your feedback now...", timestamp: new Date() }])
        setTimeout(() => router.push('/feedback'), 3000)
      } else {
        const response = await aiInterviewSimulation({ role, experienceLevel: experience, interviewType: type })
        setMessages(prev => [...prev, { role: 'ai', content: response.question, timestamp: new Date() }])
      }
    } catch (error) {
      console.error(error)
    } finally {
      setIsThinking(false)
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="min-h-screen bg-background dark aurora-bg flex flex-col">
      {/* Top Bar */}
      <header className="border-b border-white/10 bg-background/50 backdrop-blur-md px-6 py-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-xl bg-primary/20 p-2 text-primary">
              <BrainCircuit className="h-full w-full" />
            </div>
            <div>
              <h2 className="font-bold text-white">Simulation: {role}</h2>
              <p className="text-xs text-muted-foreground">{experience} • {type}</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-white">
              <Clock className="h-4 w-4 text-primary" />
              <span className="font-mono">{formatTime(timer)}</span>
            </div>
            <Button 
              variant="outline" 
              className="border-red-500/50 text-red-500 hover:bg-red-500/10 rounded-full"
              onClick={() => router.push('/dashboard')}
            >
              End Session
            </Button>
          </div>
        </div>
      </header>

      {/* Main Chat Area */}
      <main className="flex-1 overflow-y-auto no-scrollbar py-12 px-6">
        <div className="container mx-auto max-w-4xl space-y-8">
          {messages.map((msg, idx) => (
            <div 
              key={idx} 
              className={`flex ${msg.role === 'ai' ? 'justify-start' : 'justify-end'}`}
            >
              <div className={`flex gap-4 max-w-[80%] ${msg.role === 'ai' ? 'flex-row' : 'flex-row-reverse'}`}>
                <div className={`h-10 w-10 shrink-0 rounded-full flex items-center justify-center border border-white/10 ${msg.role === 'ai' ? 'bg-primary/20 text-primary' : 'bg-white/10 text-white'}`}>
                  {msg.role === 'ai' ? <BrainCircuit className="h-5 w-5" /> : <User className="h-5 w-5" />}
                </div>
                <div>
                  <GlassCard className={`p-6 rounded-2xl ${msg.role === 'ai' ? 'rounded-tl-none' : 'rounded-tr-none bg-primary/10 border-primary/20'}`}>
                    <p className="text-white leading-relaxed">{msg.content}</p>
                  </GlassCard>
                  <span className="mt-2 block text-[10px] text-muted-foreground">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {isThinking && (
            <div className="flex justify-start">
              <div className="flex gap-4">
                <div className="h-10 w-10 rounded-full flex items-center justify-center bg-primary/20 text-primary border border-white/10">
                  <BrainCircuit className="h-5 w-5" />
                </div>
                <GlassCard className="p-6 rounded-2xl rounded-tl-none">
                  <div className="flex gap-1.5">
                    <div className="h-2 w-2 rounded-full bg-primary animate-bounce [animation-delay:-0.3s]" />
                    <div className="h-2 w-2 rounded-full bg-primary animate-bounce [animation-delay:-0.15s]" />
                    <div className="h-2 w-2 rounded-full bg-primary animate-bounce" />
                  </div>
                </GlassCard>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>
      </main>

      {/* Input Area */}
      <footer className="p-6 border-t border-white/10 bg-background/50 backdrop-blur-md">
        <div className="container mx-auto max-w-4xl">
          <div className="relative flex items-center gap-4">
            <Button size="icon" variant="ghost" className="rounded-full text-muted-foreground hover:text-white hover:bg-white/5">
              <Mic2 className="h-5 w-5" />
            </Button>
            <div className="relative flex-1">
              <Input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your response..." 
                className="h-14 bg-white/5 border-white/10 rounded-2xl pl-6 pr-14 text-white placeholder:text-muted-foreground focus:ring-primary/50"
              />
              <Button 
                onClick={handleSend}
                size="icon" 
                className="absolute right-2 top-2 h-10 w-10 rounded-xl bg-primary text-white shadow-[0_0_15px_-3px_hsl(var(--primary))]"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <Button size="icon" variant="ghost" className="rounded-full text-muted-foreground hover:text-white hover:bg-white/5">
              <Volume2 className="h-5 w-5" />
            </Button>
          </div>
          <div className="mt-4 flex items-center justify-center gap-2 text-[10px] text-muted-foreground uppercase tracking-widest">
            <ShieldAlert className="h-3 w-3" />
            Professional Simulation Mode Active
          </div>
        </div>
      </footer>
    </div>
  )
}

function User(props: any) {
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
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}