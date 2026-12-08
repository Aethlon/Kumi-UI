import { Button } from "@/components/ui/button"
import { ChevronRightIcon } from "@/lib/icons"

export default function ButtonDemo() {
  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-center gap-2">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="link">Link</Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm">Small</Button>
        <Button>Default</Button>
        <Button size="lg">Large</Button>
        <Button size="icon" aria-label="Next">
          <ChevronRightIcon />
        </Button>
        <Button disabled>Disabled</Button>
      </div>
    </div>
  )
}
