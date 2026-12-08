import * as React from "react"

import {
  SetupGuide,
  type SetupGuideGroup,
} from "@/components/ui/setup-guide"

const INITIAL_GROUPS: SetupGuideGroup[] = [
  {
    label: "Workspace",
    tasks: [
      { label: "Create your workspace", done: true },
      { label: "Name your first project", done: true, cta: "Name it" },
      { label: "Set default notifications", done: false, cta: "Configure" },
    ],
  },
  {
    label: "Team",
    tasks: [
      { label: "Invite a teammate", done: false, cta: "Invite" },
      {
        label: "Connect a calendar",
        done: false,
        cta: { label: "Connect", href: "#" },
      },
    ],
  },
]

export default function SetupGuideDemo() {
  const [groups, setGroups] = React.useState(INITIAL_GROUPS)

  return (
    <SetupGuide
      title="Get Acme set up"
      description="Finish these steps so your team can ship the first project together."
      groups={groups}
      onToggle={(task, nextDone, _group, groupIndex, taskIndex) => {
        void task
        setGroups((prev) =>
          prev.map((group, gi) =>
            gi !== groupIndex
              ? group
              : {
                  ...group,
                  tasks: group.tasks.map((item, ti) =>
                    ti === taskIndex ? { ...item, done: nextDone } : item,
                  ),
                },
          ),
        )
      }}
    />
  )
}
