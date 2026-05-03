import * as React from "react"
import { cn } from "@/lib/utils"

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  glow?: boolean
}

const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, glow = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl transition-all duration-300",
          glow && "shadow-[0_0_30px_-5px_hsl(var(--primary)/0.2)] hover:shadow-[0_0_40px_-5px_hsl(var(--primary)/0.3)]",
          className
        )}
        {...props}
      >
        {glow && (
          <div className="absolute -left-1/4 -top-1/4 h-1/2 w-1/2 rounded-full bg-primary/20 blur-[100px]" />
        )}
        <div className="relative z-10">{children}</div>
      </div>
    )
  }
)
GlassCard.displayName = "GlassCard"

export { GlassCard }