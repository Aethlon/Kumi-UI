import { AppShell } from "@/components/ui/app-shell"
import { NavigationRail } from "@/components/ui/navigation-rail"
import { Gear, House, Pulse } from "@phosphor-icons/react"

export default function AppShellDemo() {
  return (
    <div className="h-64 overflow-hidden rounded-2xl shadow-[var(--shadow-card)]">
      <AppShell
        className="min-h-0"
        sidebar={
          <NavigationRail
            items={[
              { id: "home", label: "Home", icon: <House weight="light" /> },
              { id: "runs", label: "Runs", icon: <Pulse weight="light" /> },
              { id: "settings", label: "Settings", icon: <Gear weight="light" /> },
            ]}
          />
        }
        header={
          <div className="flex items-center px-4 py-3">
            <p className="text-sm font-normal">Workspace</p>
          </div>
        }
      >
        <div className="p-4">
          <p className="text-sm font-normal text-muted-foreground">Content area</p>
        </div>
      </AppShell>
    </div>
  )
}
