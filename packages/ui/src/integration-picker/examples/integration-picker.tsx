import * as React from "react"
import {
  ChatsCircleIcon as ChatsCircle,
  FolderOpenIcon as FolderOpen,
  GithubLogoIcon as GithubLogo,
  KanbanIcon as Kanban,
  NotionLogoIcon as NotionLogo,
  SlackLogoIcon as SlackLogo,
} from "@kumi/icons"

import {
  IntegrationPicker,
  type IntegrationPickerItem,
} from "@kumi/ui/integration-picker"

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

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver
      ? "handed-over"
      : reduceMotion
        ? "static"
        : paused
          ? "paused"
          : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function IntegrationPickerDemo() {
  const [integrations, setIntegrations] = React.useState(INITIAL_INTEGRATIONS)
  const [selectedId, setSelectedId] = React.useState("slack")
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % INITIAL_INTEGRATIONS.length
    setSelectedId(INITIAL_INTEGRATIONS[indexRef.current]?.id ?? "slack")
  })

  return (
    <div {...loop} className="w-full min-w-0">
      <IntegrationPicker
        integrations={integrations}
        selectedId={selectedId}
        onSelect={(item) => setSelectedId(item.id)}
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
    </div>
  )
}
