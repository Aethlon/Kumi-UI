import { Alert, AlertDescription, AlertTitle } from "@kumi/ui/alert"
import { InfoIcon, TriangleAlertIcon } from "@kumi/icons"
import { useDemoValues } from "@kumi/ui/playground"

type AlertValues = { variant: "default" | "destructive" }

export default function AlertDemo() {
  const v = useDemoValues<AlertValues>("alert")
  const destructive = v.variant === "destructive"

  return (
    <div className="w-full max-w-md">
      <Alert variant={v.variant}>
        {destructive ? <TriangleAlertIcon /> : <InfoIcon />}
        <AlertTitle>{destructive ? "Relay offline" : "Relay online"}</AlertTitle>
        <AlertDescription>
          {destructive
            ? "Retry window closing. Operator intervention required."
            : "AETHLON-02 reporting nominal across all channels."}
        </AlertDescription>
      </Alert>
    </div>
  )
}
