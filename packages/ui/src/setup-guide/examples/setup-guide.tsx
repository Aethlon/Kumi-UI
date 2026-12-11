import * as React from "react"

import { SetupGuide, type SetupGuideGroup } from "@kumi/ui/setup-guide"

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

const DONE_COUNTS = [2, 3, 4, 5] as const

function withDoneCount(groups: SetupGuideGroup[], count: number) {
  let seen = 0
  return groups.map((group) => ({
    ...group,
    tasks: group.tasks.map((task) => {
      seen += 1
      return { ...task, done: seen <= count }
    }),
  }))
}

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
    onKeyDown: (event: React.KeyboardEvent) => {
      if (event.key !== "Tab") setHandedOver(true)
    },
  }
}

export default function SetupGuideDemo() {
  const [groups, setGroups] = React.useState(INITIAL_GROUPS)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % DONE_COUNTS.length
    setGroups(withDoneCount(INITIAL_GROUPS, DONE_COUNTS[stageRef.current]))
  })

  return (
    <div {...loop} className="w-full max-w-md">
      <SetupGuide
        title="Get Acme set up"
        description="Finish these steps so your team can ship the first project together."
        groups={groups}
        onToggle={(_task, nextDone, _group, groupIndex, taskIndex) => {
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
    </div>
  )
}
