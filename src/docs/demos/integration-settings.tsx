import * as React from "react"
import { SlackLogo } from "@phosphor-icons/react"

import {
  IntegrationSettings,
  type IntegrationSettingsIntegration,
} from "@/components/ui/integration-settings"

const INITIAL: IntegrationSettingsIntegration = {
  name: "Slack",
  apiKey: "sk_live_9f27c41a",
  siteUrl: "https://hooks.kumi.app/run-42",
  timezone: "Europe/Berlin",
  enabled: true,
  icon: <SlackLogo size={20} weight="light" />,
}

export default function IntegrationSettingsDemo() {
  const [integration, setIntegration] = React.useState(INITIAL)

  return (
    <IntegrationSettings
      integration={integration}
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
  )
}
