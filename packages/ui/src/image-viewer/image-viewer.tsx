import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../dialog/dialog"

function ImageViewer({
  src,
  alt,
  caption,
  triggerLabel = "View image",
  className,
}: {
  src: string
  alt: string
  caption?: string
  triggerLabel?: string
  className?: string
}) {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" className={cn("min-h-11", className)} />}>
        {triggerLabel}
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{alt}</DialogTitle>
          {caption ? <DialogDescription>{caption}</DialogDescription> : null}
        </DialogHeader>
        <div key={src} className="s02-overlay-in overflow-hidden rounded-xl motion-reduce:animate-none">
          <img
            src={src}
            alt={alt}
            className="max-h-[60vh] w-full rounded-xl object-contain"
          />
        </div>
        {caption ? (
          <p className="text-center font-dotmatrix text-xs text-muted-foreground">{caption}</p>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}

export { ImageViewer }
