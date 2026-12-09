import { CountUp } from "@kumi/ui/count-up"

export default function CountUpDemo() {
  return (
    <div className="flex flex-wrap items-baseline gap-8">
      <span className="font-dotmatrix text-4xl text-foreground">
        <CountUp value={128} loop />
      </span>
      <span className="font-dotmatrix text-2xl text-muted-foreground">
        <CountUp value={99.2} decimals={1} loop />
      </span>
    </div>
  )
}
