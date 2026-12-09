import { useState } from "react"

import { ImageCarousel } from "@kumi/ui/image-carousel"
import { Switch } from "@kumi/ui/switch"

const IMAGES = [
  {
    id: "one",
    src: "https://picsum.photos/seed/kumi-slide-one/960/540",
    alt: "First generated slide image",
    caption: "Opening frame — dawn pass",
    meta: "SEED 04",
  },
  {
    id: "two",
    src: "https://picsum.photos/seed/kumi-slide-two/960/540",
    alt: "Second generated slide image",
    caption: "Mid sequence — harbour turn",
    meta: "SEED 19",
  },
  {
    id: "three",
    src: "https://picsum.photos/seed/kumi-slide-three/960/540",
    alt: "Third generated slide image",
    caption: "Closing frame — ridge return",
    meta: "SEED 41",
  },
]

export default function ImageCarouselDemo() {
  const [autoplay, setAutoplay] = useState(false)
  const [position, setPosition] = useState(0)

  return (
    <div className="grid w-full max-w-xl min-w-0 gap-3">
      <ImageCarousel
        images={IMAGES}
        autoplayMs={autoplay ? 3200 : 0}
        onIndexChange={(next) => setPosition(next)}
      />
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <label className="inline-flex items-center gap-2 text-sm font-normal text-foreground">
          <Switch
            checked={autoplay}
            onCheckedChange={setAutoplay}
            aria-label="Autoplay slides"
          />
          Autoplay
        </label>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          SLIDE {String(position + 1).padStart(2, "0")}
        </span>
      </div>
    </div>
  )
}
