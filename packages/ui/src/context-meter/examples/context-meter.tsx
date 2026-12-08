import { ContextMeter } from "@kumi/ui/context-meter"
import { useDemoValues } from "@kumi/ui/playground"

type ContextMeterValues = { percent: number; showSegments: boolean }

const TOTAL = 128000
const BASE_SEGMENTS = [
  { label: "Files", tokens: 25600, color: "var(--rx-sky)" },
  { label: "Conversation", tokens: 15400, color: "var(--rx-emerald)" },
  { label: "Memory", tokens: 17900, color: "var(--brand)" },
  { label: "Tools", tokens: 9500, color: "var(--rx-amber)" },
]
const BASE_TOTAL = BASE_SEGMENTS.reduce((sum, s) => sum + s.tokens, 0)

export default function ContextMeterDemo() {
  const v = useDemoValues<ContextMeterValues>("context-meter")
  const used = Math.round((v.percent / 100) * TOTAL)
  const segments = BASE_SEGMENTS.map((segment) => ({
    ...segment,
    tokens: Math.round((segment.tokens / BASE_TOTAL) * used),
  }))

  return (
    <div className="w-full max-w-sm">
      <ContextMeter
        used={used}
        total={TOTAL}
        segments={v.showSegments ? segments : undefined}
      />
    </div>
  )
}
