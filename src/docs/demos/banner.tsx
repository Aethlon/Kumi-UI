import { Banner } from "@/components/ui/banner"
import { Button } from "@/components/ui/button"

export default function BannerDemo() {
  return (
    <div className="grid w-full max-w-lg gap-2">
      <Banner
        variant="brand"
        dismissible
        action={<Button size="sm" variant="secondary">View run</Button>}
      >
        Agent run #2048 is live — vector search in progress.
      </Banner>
      <Banner variant="destructive" dismissible>
        Relay offline. Retry window closing.
      </Banner>
    </div>
  )
}
