import { RunTransit } from "@/components/ui/run-transit"

export default function RunTransitDemo() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <RunTransit
        origin={{ label: "Intake" }}
        destination={{ label: "Production" }}
        progress={0.62}
        eta={7}
      />
      <RunTransit
        origin={{ label: "Intake" }}
        destination={{ label: "Review" }}
        progress={0.35}
        eta="00:14:20"
        elapsed="00:09:05"
        delayed
      />
    </div>
  )
}
