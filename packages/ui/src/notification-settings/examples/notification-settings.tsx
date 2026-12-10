import * as React from "react"

import { NotificationSettings, type NotificationLevel } from "@kumi/ui/notification-settings"

export default function NotificationSettingsExample() {
  const [level, setLevel] = React.useState<NotificationLevel>("mentions")
  const [sound, setSound] = React.useState(true)
  const [previews, setPreviews] = React.useState(true)
  const [badgeCounts, setBadgeCounts] = React.useState(false)
  const [desktop, setDesktop] = React.useState(true)

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <NotificationSettings
        level={level}
        onLevelChange={setLevel}
        sound={sound}
        onSoundChange={setSound}
        previews={previews}
        onPreviewsChange={setPreviews}
        badgeCounts={badgeCounts}
        onBadgeCountsChange={setBadgeCounts}
        desktop={desktop}
        onDesktopChange={setDesktop}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        Level {level} - {sound ? "sound on" : "sound off"}
      </p>
    </div>
  )
}
