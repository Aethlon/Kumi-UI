import * as React from "react"

import { ChatWithData, type ChatDataTurn } from "@kumi/ui/chat-with-data"

/* Living preview: grows the conversation one deterministic turn every 2.6s
   (remounting a stage replays the bar grow-in). Pauses on hover/focus,
   hands over permanently on the first interaction, and stays static under
   prefers-reduced-motion. */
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

const TURNS: ChatDataTurn[] = [
  {
    id: "turn-1",
    question: "How did revenue trend this year?",
    answer: "Revenue grew every quarter, with Q4 the strongest period in the dataset.",
    rows: [
      { label: "Q1", value: 3.1, unit: "M" },
      { label: "Q2", value: 3.8, unit: "M" },
      { label: "Q3", value: 4.0, unit: "M" },
      { label: "Q4", value: 4.2, unit: "M" },
    ],
    confidence: 0.94,
  },
  {
    id: "turn-2",
    question: "What about churn?",
    answer: "Churn is concentrated in the starter segment; higher tiers are stable.",
    rows: [
      { label: "Starter", value: 4.1, unit: "%" },
      { label: "Growth", value: 1.8, unit: "%" },
      { label: "Enterprise", value: 0.6, unit: "%" },
    ],
    confidence: 0.88,
  },
  {
    id: "turn-3",
    question: "How are users doing?",
    answer: "Active users rose steadily, with the largest jump in March.",
    rows: [
      { label: "Jan", value: 18200 },
      { label: "Feb", value: 20400 },
      { label: "Mar", value: 24900 },
      { label: "Apr", value: 28410 },
    ],
    confidence: 0.91,
  },
]

export default function ChatWithDataDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % TURNS.length))

  return (
    <div {...loop.loopProps} className="w-full max-w-md">
      <ChatWithData
        key={stage}
        heading="Ask your data"
        datasetLabel="sales_q4"
        defaultTurns={TURNS.slice(0, stage + 1)}
        onAsk={() => loop.handOver()}
      />
    </div>
  )
}
