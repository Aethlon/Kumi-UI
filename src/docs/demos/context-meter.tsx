import { ContextMeter } from "@/components/ui/context-meter"

export default function ContextMeterDemo() {
  return (
    <div className="grid gap-6">
      <ContextMeter used={68400} total={128000} />
      <ContextMeter
        used={102000}
        total={128000}
        segments={[
          { label: "Files", tokens: 25600, color: "var(--rx-sky)" },
          { label: "Conversation", tokens: 15400, color: "var(--rx-emerald)" },
          { label: "Memory", tokens: 17900, color: "var(--brand)" },
          { label: "Tools", tokens: 9500, color: "var(--rx-amber)" },
        ]}
      />
    </div>
  )
}
