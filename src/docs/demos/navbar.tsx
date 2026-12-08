import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/ui/navbar"

export default function NavbarDemo() {
  return (
    <div className="w-full overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)]">
      <Navbar
        brand={
          <span className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-lg bg-foreground font-dotmatrix text-xs text-background">A</span>
            <span className="text-sm font-normal">Kumi</span>
          </span>
        }
        links={[
          { label: "Runs", active: true },
          { label: "Relays" },
          { label: "Settings" },
        ]}
        actions={<Button size="sm">Deploy</Button>}
      />
    </div>
  )
}
