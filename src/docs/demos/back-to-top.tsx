import { BackToTop } from "@/components/ui/back-to-top"

export default function BackToTopDemo() {
  return (
    <div className="grid max-w-md gap-2">
      <p className="text-sm font-normal text-muted-foreground">
        Scroll down the page and this control appears in the corner to bring you back to the top.
      </p>
      <BackToTop threshold={120} />
    </div>
  )
}
