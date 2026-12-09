import { FanOutGrid, type FanOutTask } from "@kumi/ui/fan-out-grid"

const TASKS: FanOutTask[] = Array.from({ length: 24 }, (_, idx) => ({
  id: `shard-${idx + 1}`,
  label: `shard-${String(idx + 1).padStart(2, "0")}`,
  worker: `worker-${(idx % 4) + 1}`,
  duration: idx < 16 ? `${(0.6 + (idx % 5) * 0.3).toFixed(1)}s` : undefined,
  status:
    idx < 14
      ? "done"
      : idx === 14
        ? "failed"
        : idx < 17
          ? "retrying"
          : idx < 21
            ? "running"
            : "queued",
}))

export default function FanOutGridDemo() {
  return <FanOutGrid tasks={TASKS} cost="$0.24" eta="9s left" />
}
