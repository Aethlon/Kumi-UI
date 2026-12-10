import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { AgentList } from "./agent-list"
import { agentListRowVariants, agentListVariants } from "./agent-list.variants"
import type { AgentListItem } from "./agent-list.types"
import Example from "./examples/agent-list"

afterEach(cleanup)

const AGENTS: AgentListItem[] = [
  { id: "atlas", name: "Atlas", model: "ATLAS-2", task: "Indexing sources", status: "running" },
  { id: "beacon", name: "Beacon", task: "Waiting for the next run", status: "idle" },
]

describe("AgentList", () => {
  it("renders one row per agent with status pills and a count", () => {
    const { container } = render(<AgentList agents={AGENTS} title="Agents" />)
    expect(container.querySelectorAll('[data-slot="agent-list-item"]')).toHaveLength(2)
    expect(screen.getByText("Running")).toBeTruthy()
    expect(screen.getByText("Indexing sources")).toBeTruthy()
    expect(screen.getByText("2")).toBeTruthy()
  })

  it("reports selection through button rows with aria-current", () => {
    render(<AgentList agents={AGENTS} selectedId="atlas" onSelect={() => undefined} />)
    const rows = screen.getAllByRole("button")
    expect(rows[0]?.getAttribute("aria-current")).toBe("true")
    expect(rows[1]?.getAttribute("aria-current")).toBeNull()
    fireEvent.click(rows[1] as HTMLElement)
  })

  it("shows the empty label when there are no agents", () => {
    render(<AgentList agents={[]} emptyLabel="Nobody here" />)
    expect(screen.getByText("Nobody here")).toBeTruthy()
  })

  it("exposes token-only variants", () => {
    expect(agentListVariants({ variant: "default" })).toContain("border-border/35")
    expect(agentListRowVariants({ state: "selected" })).toContain("bg-accent/70")
  })
})

describe("AgentListExample", () => {
  it("selects rows and filters to running agents", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Beacon/ }))
    expect(screen.getByText(/Selected \/ Beacon/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Running only" }))
    expect(screen.queryByText("Cygnus")).toBeNull()
    expect(screen.getByText("Atlas")).toBeTruthy()
  })
})
