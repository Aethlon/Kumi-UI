import { SandboxStatus } from "@/components/ui/sandbox-status"

export default function SandboxStatusDemo() {
  return (
    <div className="grid gap-3">
      <SandboxStatus
        name="Relay sandbox · us-east"
        status="running"
        cpu={38}
        memory={61}
        disk={72}
        uptime="2h 14m"
      />
      <SandboxStatus
        name="Relay sandbox · staging"
        status="paused"
        cpu={4}
        memory={12}
        disk={58}
        uptime="19h 02m"
      />
    </div>
  )
}
