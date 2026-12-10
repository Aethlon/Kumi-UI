import * as React from "react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@kumi/ui/alert-dialog"
import { Button } from "@kumi/ui/button"

export default function AlertDialogDemo() {
  const [result, setResult] = React.useState<string | null>(null)

  return (
    <div className="grid justify-items-start gap-3">
      <AlertDialog
        onOpenChange={(open) => {
          if (open) setResult(null)
        }}
      >
        <AlertDialogTrigger render={<Button variant="destructive" />}>
          Delete relay
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete relay?</AlertDialogTitle>
            <AlertDialogDescription>
              This will purge all telemetry for RELAY-0420. This action cannot be
              undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setResult("Relay kept")}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => setResult("Relay deleted")}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      {result ? (
        <p className="font-dotmatrix text-[0.7rem] text-muted-foreground uppercase">
          {result}
        </p>
      ) : null}
    </div>
  )
}
