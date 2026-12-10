import { Button } from "@kumi/ui/button"
import { toast } from "@kumi/ui/toast"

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
              type: "error",
            })
          }
        >
          Error toast
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.add({
              title: "Index rebuilt",
              description: "1,204 vectors refreshed.",
              type: "info",
              actionProps: {
                children: "Undo",
                onClick: () => toast.add({ title: "Rebuild undone", type: "info" }),
              },
            })
          }
        >
          Action toast
        </Button>
      </div>
      <p className="font-normal text-xs text-muted-foreground">
        The Toaster is mounted at the app root by the viewer. Hover or focus a toast to pause its
        timer; errors announce assertively.
      </p>
    </div>
  )
}
