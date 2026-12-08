import { Badge } from "@/components/ui/badge"

export default function BadgeDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>ONLINE</Badge>
      <Badge variant="secondary">MIRROR</Badge>
      <Badge variant="outline">OUTLINE</Badge>
      <Badge variant="destructive">OFFLINE</Badge>
      <Badge variant="ghost">GHOST</Badge>
      <Badge variant="link">LINK</Badge>
      <Badge className="bg-brand/10 font-dotmatrix text-brand">LIVE</Badge>
    </div>
  )
}
