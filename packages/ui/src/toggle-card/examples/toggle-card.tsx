import * as React from "react"

import { ToggleCard } from "../toggle-card"

export default function ToggleCardExample() {
  const [email, setEmail] = React.useState(true)
  const [push, setPush] = React.useState(false)
  return (
    <div className="grid w-full max-w-sm gap-2" role="group" aria-label="Notifications">
      <ToggleCard title="Email notifications" description="Daily digest at 9am" checked={email} onCheckedChange={setEmail} />
      <ToggleCard title="Push notifications" description="Immediate alerts" checked={push} onCheckedChange={setPush} />
      <p className="font-dotmatrix text-xs text-muted-foreground">
        EMAIL: {email ? "ON" : "OFF"} · PUSH: {push ? "ON" : "OFF"}
      </p>
    </div>
  )
}
