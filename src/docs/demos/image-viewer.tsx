import { ImageViewer } from "@/components/ui/image-viewer"

const SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='400'%3E%3Crect width='640' height='400' fill='%23121214'/%3E%3Ccircle cx='320' cy='200' r='90' fill='none' stroke='%232dd4bf' stroke-width='2'/%3E%3Ccircle cx='320' cy='200' r='6' fill='%232dd4bf'/%3E%3C/svg%3E"

export default function ImageViewerDemo() {
  return <ImageViewer src={SVG} alt="Generated relay diagram" caption="RENDER / 640×400 · SEED 42" />
}
