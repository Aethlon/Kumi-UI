import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

export default function ToastDemo() {
  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap gap-2">
        <Button
          onClick={() =>
            toast.add({
              title: "Deploy complete",
              description: "AETHLON-02 / REV 2.4.0 is live on the grid.",
              type: "success",
            })
          }
        >
          Success toast
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.add({
              title: "Relay offline",
              description: "Retry window closing.",
            })
          }
        >
          Default toast
        </Button>
      </div>
      <p className="font-normal text-xs text-muted-foreground">
        The Toaster is mounted at the app root by the viewer.
      </p>
    </div>
  )
}
