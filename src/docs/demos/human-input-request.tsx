import { HumanInputRequest } from "@/components/ui/human-input-request"

export default function HumanInputRequestDemo() {
  return (
    <HumanInputRequest
      prompt="The relay dropped twice. Restart it now, or wait for the next heartbeat window?"
      onSkip={() => undefined}
    />
  )
}
