import { AgentMonitor } from "@/components/ui/agent-monitor"

export default function AgentMonitorDemo() {
  return (
    <AgentMonitor
      name="Coder"
      role="Implementation agent"
      currentStep="Applying the heartbeat patch to 3 files"
      currentTool="git apply"
      elapsedSeconds={74}
      costSoFar={0.42}
      tokensSoFar={21_340}
      finishedSteps={[
        { label: "Read relay.ts contract", tool: "read_file" },
        { label: "Drafted heartbeat patch", tool: "edit_file" },
        { label: "Typecheck passed", tool: "bun run typecheck" },
      ]}
      approvalTitle="Apply patch to 3 files"
      approvalDescription="Coder wants to write the heartbeat fix before running the test suite."
      command="git apply relay-heartbeat.patch --stat"
    />
  )
}
