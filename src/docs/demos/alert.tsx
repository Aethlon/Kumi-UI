import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { InfoIcon, TriangleAlertIcon } from "@/lib/icons"

export default function AlertDemo() {
  return (
    <div className="grid gap-3">
      <Alert>
        <InfoIcon />
        <AlertTitle>Relay online</AlertTitle>
        <AlertDescription>
          AETHLON-02 reporting nominal across all channels.
        </AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <TriangleAlertIcon />
        <AlertTitle>Relay offline</AlertTitle>
        <AlertDescription>
          Retry window closing. Operator intervention required.
        </AlertDescription>
      </Alert>
    </div>
  )
}
