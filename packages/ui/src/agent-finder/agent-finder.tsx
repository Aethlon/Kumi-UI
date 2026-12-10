import * as React from "react"

import { ChevronLeftIcon, ChevronRightIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

interface AgentFinderCall {
  id?: string
  name: string
  type: string
  size?: string
  args?: string
  result?: string
  duration?: string
}

interface AgentFinderAgent {
  id: string
  name: string
  calls: AgentFinderCall[]
}

function initials(name: string) {
  return name
    .split(/[\s\-_]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
}

function callKey(agentId: string, call: AgentFinderCall, index: number) {
  return call.id ?? `${agentId}-${call.name}-${index}`
}

function typeGlyph(type: string) {
  const cleaned = type.replace(/[^a-zA-Z]/g, "")
  return (cleaned.slice(0, 2) || "•").toUpperCase()
}

/* Call type drives the tile hue; the type word is always in the tile's
   accessible name (`${call.name}, ${call.type}`) and the second line. */
const CALL_TONE: Record<string, string> = {
  read: "bg-rx-sky/12 text-rx-sky ring-1 ring-rx-sky/25",
  search: "bg-rx-violet/12 text-rx-violet ring-1 ring-rx-violet/25",
  edit: "bg-rx-amber/12 text-rx-amber ring-1 ring-rx-amber/25",
  test: "bg-rx-emerald/12 text-rx-emerald ring-1 ring-rx-emerald/25",
  index: "bg-rx-cyan/12 text-rx-cyan ring-1 ring-rx-cyan/25",
}

function callTone(type: string) {
  return CALL_TONE[type.toLowerCase()] ?? "bg-muted text-muted-foreground"
}

function QuickLook({ call }: { call: AgentFinderCall }) {
  const facts: { label: string; value?: string }[] = [
    { label: "Type", value: call.type },
    { label: "Size", value: call.size },
    { label: "Duration", value: call.duration },
  ]

  return (
    <div data-slot="agent-finder-quick-look" className="flex flex-col gap-3">
      <p className="text-micro">Quick Look</p>
      <p className="font-dotmatrix text-xs break-all text-foreground">{call.name}</p>
      <div className="flex flex-col gap-1">
        {facts.map((fact) => (
          <div key={fact.label} className="flex items-baseline justify-between gap-3">
            <span className="text-xs font-normal text-muted-foreground">{fact.label}</span>
            <span className="font-dotmatrix text-xs text-foreground">{fact.value ?? "—"}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-1.5">
        <p className="text-micro">Args</p>
        <pre className="overflow-x-auto rounded-lg bg-muted/50 p-2 font-dotmatrix text-[0.65rem] leading-relaxed break-all whitespace-pre-wrap text-foreground">
          {call.args ?? "No args recorded"}
        </pre>
      </div>
      <div className="flex flex-col gap-1.5">
        <p className="text-micro">Result</p>
        <pre className="overflow-x-auto rounded-lg bg-muted/50 p-2 font-dotmatrix text-[0.65rem] leading-relaxed break-all whitespace-pre-wrap text-foreground">
          {call.result ?? "No result recorded"}
        </pre>
      </div>
    </div>
  )
}

function AgentFinder({
  agents,
  title = "Run",
  onSelect,
  className,
}: {
  agents: AgentFinderAgent[]
  title?: string
  onSelect?: (call: AgentFinderCall, agent: AgentFinderAgent) => void
  className?: string
}) {
  const [activeAgentId, setActiveAgentId] = React.useState<string | undefined>(agents[0]?.id)
  const [selectedKey, setSelectedKey] = React.useState<string | undefined>(undefined)
  const [history, setHistory] = React.useState<string[]>(() =>
    agents[0] ? [agents[0].id] : [],
  )
  const [historyIndex, setHistoryIndex] = React.useState(0)

  const activeAgent = agents.find((agent) => agent.id === activeAgentId) ?? agents[0]
  const selectedIndex = activeAgent
    ? activeAgent.calls.findIndex(
        (call, index) => callKey(activeAgent.id, call, index) === selectedKey,
      )
    : -1
  const selectedCall =
    activeAgent && selectedIndex >= 0 ? activeAgent.calls[selectedIndex] : activeAgent?.calls[0]

  function selectCall(agent: AgentFinderAgent, call: AgentFinderCall, index: number) {
    setSelectedKey(callKey(agent.id, call, index))
    onSelect?.(call, agent)
  }

  function visitAgent(id: string) {
    if (id === activeAgent?.id) return
    const agent = agents.find((item) => item.id === id)
    if (!agent) return
    setActiveAgentId(id)
    setSelectedKey(agent.calls[0] ? callKey(agent.id, agent.calls[0], 0) : undefined)
    setHistory((prev) => {
      if (prev[historyIndex] === id) return prev
      const next = [...prev.slice(0, historyIndex + 1), id]
      return next
    })
    setHistoryIndex((prev) => prev + 1)
  }

  function goBack() {
    const target = history[historyIndex - 1]
    if (!target) return
    const agent = agents.find((item) => item.id === target)
    setHistoryIndex((prev) => prev - 1)
    if (agent) {
      setActiveAgentId(target)
      setSelectedKey(agent.calls[0] ? callKey(agent.id, agent.calls[0], 0) : undefined)
    }
  }

  function goForward() {
    const target = history[historyIndex + 1]
    if (!target) return
    const agent = agents.find((item) => item.id === target)
    setHistoryIndex((prev) => prev + 1)
    if (agent) {
      setActiveAgentId(target)
      setSelectedKey(agent.calls[0] ? callKey(agent.id, agent.calls[0], 0) : undefined)
    }
  }

  if (!activeAgent) return null

  return (
    <div
      data-slot="agent-finder"
      className={cn(
        "flex w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-center gap-3 bg-muted/40 px-3 py-2">
        <span aria-hidden className="flex shrink-0 items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-muted-foreground/40" />
          <span className="size-2.5 rounded-full bg-muted-foreground/40" />
          <span className="size-2.5 rounded-full bg-muted-foreground/40" />
        </span>
        <div className="flex shrink-0 items-center gap-0.5">
          <button
            type="button"
            aria-label="Back"
            disabled={historyIndex <= 0}
            onClick={goBack}
            className="flex size-6 items-center justify-center rounded-md text-muted-foreground transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-muted hover:text-foreground active:scale-[0.94] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40 max-sm:size-11"
          >
            <ChevronLeftIcon className="size-3.5" />
          </button>
          <button
            type="button"
            aria-label="Forward"
            disabled={historyIndex >= history.length - 1}
            onClick={goForward}
            className="flex size-6 items-center justify-center rounded-md text-muted-foreground transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-muted hover:text-foreground active:scale-[0.94] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40 max-sm:size-11"
          >
            <ChevronRightIcon className="size-3.5" />
          </button>
        </div>
        <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
          {title}
          <span className="text-muted-foreground"> / {activeAgent.name}</span>
        </p>
        <span
          key={`${activeAgent.id}-${activeAgent.calls.length}`}
          className="s02-pop-in shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums motion-reduce:animate-none"
        >
          {activeAgent.calls.length} CALLS
        </span>
      </div>

      <div className="flex min-w-0">
        <div className="flex w-32 shrink-0 flex-col gap-1 p-2 sm:w-40">
          <p className="text-micro px-1.5 pt-1 pb-1.5">Agents</p>
          <div key={activeAgent.id} className="s02-list-in flex flex-col gap-1">
            {agents.map((agent) => {
              const isActive = agent.id === activeAgent.id
              return (
                <button
                  key={agent.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => visitAgent(agent.id)}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-2 py-1.5 text-left transition-[background-color,color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none max-sm:min-h-11",
                    isActive ? "bg-brand/10 ring-1 ring-brand/25" : "hover:bg-muted/60",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "flex size-7 shrink-0 items-center justify-center rounded-lg font-dotmatrix text-[0.65rem] transition-colors duration-200 ease-[var(--ease-snappy)]",
                      isActive ? "bg-brand/10 text-brand" : "bg-muted text-muted-foreground",
                    )}
                  >
                    {initials(agent.name)}
                  </span>
                  <span
                    className={cn(
                      "min-w-0 flex-1 truncate text-sm font-normal",
                      isActive ? "text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {agent.name}
                  </span>
                  <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
                    {agent.calls.length}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="min-w-0 flex-1 p-3">
          <div
            key={activeAgent.id}
            className="s02-list-in grid grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] gap-1.5"
          >
            {activeAgent.calls.map((call, index) => {
              const key = callKey(activeAgent.id, call, index)
              const isSelected = selectedCall === call
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={isSelected}
                  aria-label={`${call.name}, ${call.type}`}
                  onClick={() => selectCall(activeAgent, call, index)}
                  onDoubleClick={() => selectCall(activeAgent, call, index)}
                  className={cn(
                    "flex flex-col items-center gap-1.5 rounded-xl p-2.5 text-center transition-[background-color,color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] active:scale-[0.97] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
                    isSelected ? "bg-brand/10 ring-1 ring-brand/25" : "hover:bg-muted/60",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-lg font-dotmatrix text-[0.65rem] transition-[background-color,color,box-shadow] duration-200 ease-[var(--ease-snappy)]",
                      isSelected ? "bg-brand/10 text-brand ring-1 ring-brand/30" : callTone(call.type),
                    )}
                  >
                    {typeGlyph(call.type)}
                  </span>
                  <span className="w-full truncate font-dotmatrix text-[0.65rem] text-foreground">
                    {call.name}
                  </span>
                  <span className="w-full truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                    {call.size ?? call.type}
                  </span>
                </button>
              )
            })}
          </div>
          {activeAgent.calls.length === 0 ? (
            <p className="s02-pop-in px-2 py-6 text-center text-xs font-normal text-muted-foreground">
              No tool calls for {activeAgent.name} yet
            </p>
          ) : null}
          {selectedCall ? (
            <div
              key={`mobile-${callKey(activeAgent.id, selectedCall, selectedIndex)}`}
              className="s02-pop-in mt-3 rounded-xl bg-muted/30 p-3 sm:hidden"
            >
              <QuickLook call={selectedCall} />
            </div>
          ) : null}
        </div>

        {selectedCall ? (
          <aside
            key={`aside-${callKey(activeAgent.id, selectedCall, selectedIndex)}`}
            className="s02-pop-in hidden w-56 shrink-0 flex-col gap-3 p-3 sm:flex"
          >
            <QuickLook call={selectedCall} />
          </aside>
        ) : null}
      </div>
    </div>
  )
}

export { AgentFinder }
export type { AgentFinderAgent, AgentFinderCall }
