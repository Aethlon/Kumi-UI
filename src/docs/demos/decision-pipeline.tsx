import { DecisionPipeline } from "@/components/ui/decision-pipeline"

export default function DecisionPipelineDemo() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <DecisionPipeline
        request="Investigate the RELAY-0420 latency spike and patch the retry storm in checkout."
        steps={[
          { label: "Classify intent", status: "done", value: "latency_investigation", cost: "$0.004", tokens: 812 },
          { label: "Read traces", status: "done", value: "trace RELAY-0420 · 3 spans", cost: "$0.011", tokens: 2048 },
          { label: "Draft patch", status: "running", value: "checkout/retry.ts", cost: "$0.023", tokens: 1322 },
          { label: "Verify diff", status: "pending", value: "tests pending", cost: "—" },
          { label: "Reply", status: "pending", value: "summary pending", cost: "—" },
        ]}
      />
      <DecisionPipeline
        title="Completed run"
        request="Refund the duplicate charge on invoice INV-88 from run #A013F?"
        steps={[
          { label: "Match invoice", status: "done", value: "INV-88 · duplicate", cost: "$0.003", tokens: 640 },
          { label: "Check ledger", status: "done", value: "charged twice", cost: "$0.007", tokens: 1180 },
          { label: "Issue refund", status: "done", value: "refund queued", cost: "$0.005", tokens: 905 },
        ]}
      />
    </div>
  )
}
