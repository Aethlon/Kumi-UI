import * as React from "react"

import { ImageComposer, type ComposerImage, type ImageComposerPayload } from "@kumi/ui/image-composer"

export default function ImageComposerExample() {
  const [sent, setSent] = React.useState<ImageComposerPayload[]>([])
  const [images, setImages] = React.useState<ComposerImage[]>([
    { id: "hero", name: "hero-banner.png", meta: "1.2 MB" },
  ])
  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <ImageComposer
        images={images}
        onImagesChange={setImages}
        onAddImage={() => setImages((c) => [...c, { id: `shot-${c.length + 1}`, name: `product-shot-${c.length}.jpg`, meta: "840 KB" }])}
        onSubmit={(p) => setSent((c) => [...c, p])}
      />
      {sent.length ? (
        <ul className="flex flex-col gap-1" aria-label="Submitted image prompts">
          {sent.map((p, i) => (
            <li key={i} className="truncate font-dotmatrix text-[0.7rem] text-muted-foreground">
              [{p.images.length} img] {p.text}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
