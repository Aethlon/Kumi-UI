import { ErrorState } from "@/components/ui/error-state"

export default function ErrorStateDemo() {
  return (
    <ErrorState
      title="Telemetry unavailable"
      description="RELAY-0420 stopped reporting 4 minutes ago. Last frame was received at 08:37:12."
      onRetry={() => undefined}
    />
  )
}
