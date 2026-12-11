import * as React from "react"
import { SlackLogoIcon as SlackLogo } from "@kumi/icons"

import {
  IntegrationSettings,
  type IntegrationSettingsIntegration,
} from "@kumi/ui/integration-settings"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const INITIAL: IntegrationSettingsIntegration = {
  name: "Slack",
  apiKey: "sk_live_9f27c41a",
  siteUrl: "https://hooks.kumi.app/run-42",
  timezone: "Europe/Berlin",
  enabled: true,
  icon: <SlackLogo size={20} weight="light" />,
}

const STAGES = [
  { timezone: "Europe/Berlin", enabled: true },
  { timezone: "America/New_York", enabled: true },
  { timezone: "America/New_York", enabled: false },
] as const

export default function IntegrationSettingsDemo() {
  const [integration, setIntegration] = React.useState(INITIAL)
  const [stageIndex, setStageIndex] = React.useState(0)
  const loop = useLivingLoop(() => {
    setStageIndex((current) => (current + 1) % STAGES.length)
  })
  const stage = STAGES[stageIndex]

  return (
    <div {...loop.loopProps} className="w-full">
      <IntegrationSettings
        integration={{ ...integration, timezone: stage.timezone, enabled: stage.enabled }}
        validated
        timezones={[
          "UTC",
          "Europe/London",
          "Europe/Berlin",
          "America/New_York",
          "America/Los_Angeles",
          "Asia/Tokyo",
        ]}
        onSave={(values) => setIntegration((prev) => ({ ...prev, ...values }))}
      />
    </div>
  )
}
