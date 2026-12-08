import { cn } from "@/lib/utils"

function TypingIndicator({
  label = "Agent is typing",
  className,
}: {
  label?: string
  className?: string
}) {
  return (
    <div
      data-slot="typing-indicator"
      role="status"
      aria-label={label}
      className={cn("inline-flex items-center gap-2.5", className)}
    >
      <span className="inline-flex items-center gap-1" aria-hidden>
        {[0, 1, 2].map((index) => (
          <span
            key={index}
            className="s02-breathe size-1.5 rounded-full bg-muted-foreground"
            style={{ animationDelay: `${index * 180}ms` }}
          />
        ))}
      </span>
      <span className="text-sm font-normal text-muted-foreground">{label}</span>
    </div>
  )
}

export { TypingIndicator }
