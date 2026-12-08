import { ImageArtifact } from "@/components/ui/image-artifact"

const SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='360'%3E%3Crect width='640' height='360' fill='%23121214'/%3E%3Ccircle cx='180' cy='180' r='70' fill='none' stroke='%232dd4bf' stroke-width='2'/%3E%3Ccircle cx='460' cy='180' r='70' fill='none' stroke='%23e8e8e8' stroke-width='2'/%3E%3Cpath d='M250 180h140' stroke='%23888' stroke-width='2'/%3E%3Ccircle cx='320' cy='180' r='6' fill='%232dd4bf'/%3E%3C/svg%3E"

export default function ImageArtifactDemo() {
  return (
    <ImageArtifact
      title="Relay topology"
      src={SVG}
      alt="Diagram of two relays connected through a shared hub"
      caption="GENERATED · SEED 42"
      version="V2"
    />
  )
}
