import { RunHistory } from "@/components/ui/run-history"

export default function RunHistoryDemo() {
  return (
    <RunHistory
      defaultActiveId="run-8f31k2"
      runs={[
        {
          id: "run-8f31k2",
          title: "Consolidate billing settings",
          status: "running",
          outcome: "Step 4 of 6",
          duration: "2m 14s",
          tokens: 18420,
          time: "09:41",
        },
        {
          id: "run-7c02a9",
          title: "Fix flaky checkout tests",
          status: "complete",
          outcome: "Merged · 3 files",
          duration: "6m 03s",
          tokens: 41208,
          time: "08:17",
        },
        {
          id: "run-61bd44",
          title: "Rotate expired API keys",
          status: "paused",
          outcome: "Waiting for approval",
          duration: "48s",
          tokens: 3910,
          time: "Yesterday",
        },
        {
          id: "run-54e90c",
          title: "Draft release notes for v0.4",
          status: "complete",
          outcome: "Published",
          duration: "1m 37s",
          tokens: 9874,
          time: "Yesterday",
        },
        {
          id: "run-49aa17",
          title: "Migrate settings panels",
          status: "error",
          outcome: "Failed at test step",
          duration: "3m 52s",
          tokens: 22140,
          time: "Mon",
        },
      ]}
    />
  )
}
