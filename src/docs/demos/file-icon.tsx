import { FileIcon } from "@/components/ui/file-icon"

export default function FileIconDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {["settings.tsx", "tokens.ts", "server.py", "data.json", "notes.md", "hero.png"].map(
        (name) => (
          <span key={name} className="flex items-center gap-2">
            <FileIcon filename={name} />
            <span className="font-dotmatrix text-xs text-muted-foreground">{name}</span>
          </span>
        ),
      )}
    </div>
  )
}
