import { Button } from "@/components/ui/button"
import { Sparkles } from "@/components/ui/sparkles"

export default function SparklesDemo() {
  return (
    <Sparkles className="w-full max-w-md rounded-2xl bg-card px-6 py-10 text-center shadow-[var(--shadow-card)]">
      <div className="grid justify-items-center gap-3">
        <h3 className="text-lg font-semibold text-foreground">Ready to deploy?</h3>
        <p className="max-w-xs text-sm font-normal text-muted-foreground">
          Ship the run with a quiet field of live sparkles behind the call to action.
        </p>
        <Button>Deploy run</Button>
      </div>
    </Sparkles>
  )
}
