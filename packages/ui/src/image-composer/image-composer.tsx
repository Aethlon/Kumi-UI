import * as React from "react"
import { ImageIcon, PlusIcon as Plus, XIcon as X } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { PromptComposer } from "../prompt-composer/prompt-composer"
import { imageComposerVariants, type ImageComposerVariantProps } from "./image-composer.variants"
import type { ComposerImage, ImageComposerProps } from "./image-composer.types"

const DEFAULT_POOL: ComposerImage[] = [
  { id: "img-pool-1", name: "hero-banner.png", meta: "1.2 MB" },
  { id: "img-pool-2", name: "product-shot.jpg", meta: "840 KB" },
  { id: "img-pool-3", name: "texture-grid.png", meta: "2.1 MB" },
]

const DEFAULT_IMAGES: ComposerImage[] = [DEFAULT_POOL[0]]

function ImageComposer({
  className, variant, size, value, defaultValue, placeholder = "Describe the image edit\u2026",
  disabled = false, images, defaultImages = DEFAULT_IMAGES, imagePool = DEFAULT_POOL,
  onValueChange, onImagesChange, onAddImage, onSubmit, id,
}: ImageComposerProps & ImageComposerVariantProps) {
  const [internalImages, setInternalImages] = React.useState<ComposerImage[]>(defaultImages)
  const current = images ?? internalImages

  function setImages(next: ComposerImage[]) {
    if (images === undefined) setInternalImages(next)
    onImagesChange?.(next)
  }

  function addImage() {
    if (onAddImage) {
      onAddImage()
      return
    }
    const next = imagePool.find((item) => !current.some((c) => c.id === item.id))
    if (next) setImages([...current, next])
  }

  return (
    <div id={id} data-slot="image-composer" data-image-count={current.length} className={cn(imageComposerVariants({ variant, size }), className)}>
      <PromptComposer
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        onSubmit={(text) => onSubmit?.({ text, images: current })}
        placeholder={placeholder}
        disabled={disabled}
        attachments={
          current.length > 0 ? (
            <div className="flex min-w-0 flex-col gap-2 px-1" role="list" aria-label="Attached images">
              <div className="s02-list-in flex flex-wrap gap-2">
                {current.map((image) => (
                  <figure key={image.id} role="listitem" data-slot="image-composer-item" className="group relative w-20 shrink-0 sm:w-24">
                    {image.src ? (
                      <img src={image.src} alt={image.alt ?? image.name} className="aspect-square w-full rounded-lg border border-border/35 object-cover" />
                    ) : (
                      <span aria-hidden className="flex aspect-square w-full items-center justify-center rounded-lg border border-border/35 bg-muted/60 text-muted-foreground">
                        <ImageIcon size={22} weight="light" />
                      </span>
                    )}
                    <Button
                      type="button" variant="secondary" size="icon-xs"
                      aria-label={`Remove ${image.name}`} disabled={disabled}
                      onClick={() => setImages(current.filter((c) => c.id !== image.id))}
                      className="absolute top-1 right-1 size-6 shrink-0 after:absolute after:-inset-2.5 after:content-['']"
                    >
                      <X size={12} weight="light" aria-hidden />
                    </Button>
                    <figcaption className="mt-1 flex min-w-0 items-baseline gap-1">
                      <span className="truncate text-xs font-normal text-foreground">{image.name}</span>
                      {image.meta ? <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">{image.meta}</span> : null}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ) : undefined
        }
        leftActions={
          <Button type="button" variant="secondary" size="sm" disabled={disabled} onClick={addImage} className="gap-1 max-sm:min-h-11">
            <Plus size={13} weight="light" aria-hidden /> Add image
          </Button>
        }
        footer={
          <span className="truncate" aria-live="polite" data-image-count={current.length}>
            <span key={current.length} className="s02-pop-in inline-block">
              {current.length ? `${current.length} IMAGE${current.length === 1 ? "" : "S"} ATTACHED \u00b7 ENTER SENDS` : "NO IMAGES \u00b7 ADD ONE OR TYPE A PROMPT"}
            </span>
          </span>
        }
      />
    </div>
  )
}

export { ImageComposer }
