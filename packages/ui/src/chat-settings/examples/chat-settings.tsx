import * as React from "react"

import { ChatSettings, type ChatDensity } from "@kumi/ui/chat-settings"

export default function ChatSettingsExample() {
  const [notifications, setNotifications] = React.useState(true)
  const [sound, setSound] = React.useState(true)
  const [enterToSend, setEnterToSend] = React.useState(true)
  const [linkPreviews, setLinkPreviews] = React.useState(false)
  const [density, setDensity] = React.useState<ChatDensity>("comfortable")

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <ChatSettings
        notifications={notifications}
        onNotificationsChange={setNotifications}
        sound={sound}
        onSoundChange={setSound}
        enterToSend={enterToSend}
        onEnterToSendChange={setEnterToSend}
        linkPreviews={linkPreviews}
        onLinkPreviewsChange={setLinkPreviews}
        density={density}
        onDensityChange={setDensity}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {notifications ? "Alerts on" : "Alerts off"} - {density}
      </p>
    </div>
  )
}
