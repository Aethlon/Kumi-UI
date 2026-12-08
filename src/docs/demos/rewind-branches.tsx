import { RewindBranches } from "@/components/ui/rewind-branches"

export default function RewindBranchesDemo() {
  return (
    <RewindBranches
      checkpoints={[
        { id: "cp1", label: "Plan approved", time: "00:01:12" },
        { id: "cp2", label: "Token rotation patched", time: "00:04:48", active: true },
        { id: "cp3", label: "Auth tests green", time: "00:07:20" },
        { id: "cp4", label: "Deploy requested", time: "00:09:02" },
      ]}
      newAttempt={["Retry with narrower scope", "Re-run auth tests"]}
    />
  )
}
