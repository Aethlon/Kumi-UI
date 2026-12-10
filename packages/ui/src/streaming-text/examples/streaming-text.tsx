import { StreamingText } from "@kumi/ui/streaming-text"

const TEXT =
  "I reused the existing design tokens and consolidated the settings layout. Type checking passed on the first run, so the patch is ready for review."

export default function StreamingTextDemo() {
  return (
    <div className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-4">
      <div className="rounded-xl bg-card p-4 shadow-[var(--shadow-surface)]">
        <p className="text-sm font-normal leading-relaxed text-foreground">
          <StreamingText
            text={TEXT}
            speed={14}
            chunk={2}
            startDelay={300}
            loop
            loopDelayMs={2600}
          />
        </p>
        <div className="mt-3 flex items-center gap-2 font-dotmatrix text-[0.7rem] tracking-wide uppercase">
          <span aria-hidden className="s02-breathe size-1.5 rounded-full bg-brand" />
          <span className="text-brand">streaming · loop</span>
        </div>
      </div>
      <div className="rounded-xl bg-muted/30 px-4 py-3">
        <p className="font-dotmatrix text-xs text-muted-foreground">
          <span className="text-foreground">$</span>{" "}
          <StreamingText
            text="bun run typecheck · 0 errors"
            cursor="block"
            speed={90}
            chunk={1}
            startDelay={500}
            reveal="words"
            loop
          />
        </p>
      </div>
      <p className="px-1 text-xs font-normal text-muted-foreground">
        The caret is an eased opacity breathe; hover or focus holds the loop, and
        reduced motion shows the full line with no caret.
      </p>
    </div>
  )
}
