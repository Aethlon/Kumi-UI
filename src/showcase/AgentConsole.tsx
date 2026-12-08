import { useEffect, useRef, useState } from "react"

import { Play } from "@phosphor-icons/react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  MessageScroller,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"
import { OctagonXIcon } from "@/lib/icons"
import { CountUp } from "@/components/ui/count-up"

type LogLevel = "INFO" | "DBG" | "WRN"

interface LogEntry {
  id: number
  time: string
  level: LogLevel
  message: string
}

const STREAM_LINES = [
  "vector store warmed, 128 chunks resident",
  "relay 0420 handshake ok",
  "tool: search(telemetry)",
  "LLM round-trip 1.8s",
  "draft runbook PB-09",
  "policy check passed, trace #9F2 open",
  "fetch_telemetry on RELAY-0420",
  "chunk relevance re-scored, top 6 kept",
  "tool: run(playbook PB-09)",
  "mirror channel sync 100%",
  "context window compacted to 12k tokens",
  "agent loop iteration 4",
  "tool: write(scratchpad)",
  "temperature drift 0.4% — within tolerance",
  "uplink latency 42ms",
  "draft revised, diff +18 lines",
  "LLM round-trip 2.1s",
  "final response queued to operator console",
]

const LEVELS: LogLevel[] = ["INFO", "INFO", "DBG", "INFO", "WRN"]

const TICK_MS = 450
const MAX_LINES = 60
const SEED_LINES = 6

function formatTime(ms: number) {
  const total = Math.floor(ms / 1000)
  const mm = String(Math.floor(total / 60)).padStart(2, "0")
  const ss = String(total % 60).padStart(2, "0")
  const mmm = String(ms % 1000).padStart(3, "0")
  return `${mm}:${ss}.${mmm}`
}

function AgentConsole() {
  const [running, setRunning] = useState(true)
  const [entries, setEntries] = useState<LogEntry[]>(() =>
    Array.from({ length: SEED_LINES }, (_, index) => ({
      id: index,
      time: formatTime(index * TICK_MS),
      level: LEVELS[index % LEVELS.length],
      message: STREAM_LINES[index % STREAM_LINES.length],
    })),
  )
  const cursorRef = useRef(SEED_LINES)
  const timeRef = useRef(SEED_LINES * TICK_MS)

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      const cursor = cursorRef.current
      const time = timeRef.current
      cursorRef.current = cursor + 1
      timeRef.current = time + TICK_MS
      setEntries((prev) => [
        ...prev.slice(-(MAX_LINES - 1)),
        {
          id: cursor,
          time: formatTime(time),
          level: LEVELS[cursor % LEVELS.length],
          message: STREAM_LINES[cursor % STREAM_LINES.length],
        },
      ])
    }, TICK_MS)
    return () => window.clearInterval(id)
  }, [running])

  return (
    <div className="flex h-[560px] flex-col overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)]">
      <header className="flex items-center gap-3 p-5">
        <div className="min-w-0">
          <p className="truncate font-normal text-sm text-foreground">
            Vector store compaction
          </p>
          <p className="mt-0.5 font-dotmatrix text-xs text-muted-foreground">
            RUN #0042
          </p>
        </div>
        {running ? (
          <Badge className="bg-brand/10 font-dotmatrix text-brand">
            RUNNING
          </Badge>
        ) : (
          <Badge
            variant="ghost"
            className="font-dotmatrix text-muted-foreground"
          >
            IDLE
          </Badge>
        )}
        <div className="flex-1" />
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setRunning((value) => !value)}
          aria-label={running ? "Stop run" : "Resume run"}
        >
          {running ? (
            <OctagonXIcon />
          ) : (
            <Play weight="light" />
          )}
        </Button>
      </header>

      <MessageScrollerProvider>
        <MessageScroller className="min-h-0 flex-1">
          <MessageScrollerViewport>
            <MessageScrollerContent className="gap-1 px-5 pb-4">
              {entries.map((entry, index) => (
                <MessageScrollerItem
                  key={entry.id}
                  scrollAnchor={index === entries.length - 1}
                  className="flex gap-3 py-0.5"
                >
                  <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground">
                    {entry.time}
                  </span>
                  <span
                    className={
                      entry.level === "WRN"
                        ? "text-micro w-8 shrink-0 text-foreground"
                        : "text-micro w-8 shrink-0 text-muted-foreground"
                    }
                  >
                    {entry.level}
                  </span>
                  <span className="truncate font-normal text-sm text-foreground">
                    {entry.message}
                  </span>
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
        </MessageScroller>
      </MessageScrollerProvider>

      <footer className="flex items-end gap-10 p-5 pt-4">
        <div>
          <p className="text-micro">Tokens</p>
          <p className="mt-1 font-dotmatrix text-lg text-foreground">
            <CountUp value={48291} />
          </p>
        </div>
        <div>
          <p className="text-micro">Steps</p>
          <p className="mt-1 font-dotmatrix text-lg text-foreground">
            <CountUp value="07" />
          </p>
        </div>
        <div>
          <p className="text-micro">Elapsed</p>
          <p className="mt-1 font-dotmatrix text-lg text-foreground">
            <CountUp value="00:04:12" />
          </p>
        </div>
      </footer>
    </div>
  )
}

export { AgentConsole }
