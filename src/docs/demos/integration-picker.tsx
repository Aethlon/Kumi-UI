import * as React from "react"
import {
  ChatsCircle,
  FolderOpen,
  GithubLogo,
  Kanban,
  NotionLogo,
  SlackLogo,
} from "@phosphor-icons/react"

import {
  IntegrationPicker,
  type IntegrationPickerItem,
} from "@/components/ui/integration-picker"

const INITIAL_INTEGRATIONS: IntegrationPickerItem[] = [
  {
    id: "slack",
    name: "Slack",
    category: "Communication",
    connected: true,
    icon: <SlackLogo size={20} weight="light" />,
    description: "Post run summaries and alerts to a channel.",
    docsUrl: "#",
  },
  {
    id: "github",
    name: "GitHub",
    category: "Developer",
    connected: true,
    icon: <GithubLogo size={20} weight="light" />,
    description: "Link pull requests to tasks automatically.",
    docsUrl: "#",
  },
  {
    id: "notion",
    name: "Notion",
    category: "Docs",
    icon: <NotionLogo size={20} weight="light" />,
    description: "Attach specs and meeting notes to projects.",
    docsUrl: "#",
  },
  {
    id: "drive",
    name: "Drive",
    category: "Storage",
    icon: <FolderOpen size={20} weight="light" />,
    description: "Reference files without leaving the workspace.",
    docsUrl: "#",
  },
  {
    id: "linear",
    name: "Linear",
    category: "Developer",
    icon: <Kanban size={20} weight="light" />,
    description: "Sync issues two ways with your boards.",
    docsUrl: "#",
  },
  {
    id: "support",
    name: "Intercom",
    category: "Communication",
    icon: <ChatsCircle size={20} weight="light" />,
    description: "Turn support conversations into tasks.",
    docsUrl: "#",
  },
]

export default function IntegrationPickerDemo() {
  const [integrations, setIntegrations] = React.useState(INITIAL_INTEGRATIONS)

  return (
    <IntegrationPicker
      integrations={integrations}
      onConnect={(item, connected) => {
        setIntegrations((prev) =>
          prev.map((candidate) =>
            candidate.id === item.id
              ? { ...candidate, connected }
              : candidate,
          ),
        )
      }}
    />
  )
}
