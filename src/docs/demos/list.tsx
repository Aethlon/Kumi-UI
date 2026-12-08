import { Gear, Pulse } from "@phosphor-icons/react"

import { List, ListItem } from "@/components/ui/list"
import { StatusIndicator } from "@/components/ui/status-indicator"

export default function ListDemo() {
  return (
    <div className="w-full max-w-sm rounded-2xl bg-card p-2 shadow-[var(--shadow-card)]">
      <List>
        <ListItem
          active
          title="Relay 0420"
          description="Primary uplink · 08:41:32"
          leading={<Pulse weight="light" />}
          trailing={<StatusIndicator status="online" showLabel={false} />}
        />
        <ListItem
          title="Settings"
          description="Workspace preferences"
          leading={<Gear weight="light" />}
          onClick={() => undefined}
        />
      </List>
    </div>
  )
}
