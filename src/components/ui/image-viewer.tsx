import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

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
      <DialogTrigger render={<Button variant="outline" className={className} />}>
        {triggerLabel}
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{alt}</DialogTitle>
          {caption ? <DialogDescription>{caption}</DialogDescription> : null}
        </DialogHeader>
        <img
          src={src}
          alt={alt}
          className="max-h-[60vh] w-full rounded-xl object-contain"
        />
        {caption ? (
          <p className="text-center font-dotmatrix text-xs text-muted-foreground">{caption}</p>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}

export { ImageViewer }
