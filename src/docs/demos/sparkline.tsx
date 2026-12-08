import { Sparkline } from "@/components/ui/sparkline"
import { Field } from "@/components/ui/field"

export default function SparklineDemo() {
  return (
    <Field label="Runs / hour">
      <div className="w-full max-w-xs"><Sparkline data={[4, 7, 5, 9, 6, 11, 8, 12, 10, 14]} /></div>
    </Field>
  )
}
