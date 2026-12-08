import { MagneticButton } from "@/components/ui/magnetic-button"

export default function MagneticButtonDemo() {
  return (
    <div className="grid justify-items-start gap-3 p-4">
      <MagneticButton label="Deploy to grid" />
      <p className="text-sm font-normal text-muted-foreground">Move the pointer near the button to feel the pull.</p>
    </div>
  )
}
