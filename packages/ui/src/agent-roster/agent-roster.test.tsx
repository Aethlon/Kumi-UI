import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { AgentRoster } from "./agent-roster"
import Example from "./examples/agent-roster"

afterEach(cleanup)

const AGENTS = [
  { name: "Orchestrator", role: "Planning", status: "running" as const, task: "3 / 5 steps" },
  { name: "Explorer", role: "Analysis", status: "complete" as const },
  { name: "Builder", role: "Implementation", status: "busy" as const },
  { name: "Reviewer", role: "Validation", status: "idle" as const },
]

describe("AgentRoster", () => {
  it("renders every agent as a selectable row", () => {
    const onSelect = vi.fn()
    const { container } = render(
      <AgentRoster agents={AGENTS} selectedName="Orchestrator" onSelect={onSelect} />,
    )
    const rows = screen.getAllByRole("button")
    expect(rows).toHaveLength(4)
    fireEvent.click(rows[1] as HTMLElement)
    expect(onSelect).toHaveBeenCalledWith(AGENTS[1])
    expect(container.querySelector('[data-selected]')?.textContent).toContain("Orchestrator")
  })

  it("filters by status and shows an animated empty view", () => {
    const { container } = render(<AgentRoster agents={AGENTS} showFilter />)
    fireEvent.click(screen.getByRole("button", { name: "done" }))
    expect(screen.getByText("Explorer")).toBeTruthy()
    expect(screen.queryByText("Builder")).toBeNull()

    fireEvent.click(screen.getByRole("button", { name: "active" }))
    expect(screen.getByText("Orchestrator")).toBeTruthy()
    expect(screen.getByText("Builder")).toBeTruthy()
    expect(screen.queryByText("Explorer")).toBeNull()
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
  })

  it("shows an animated empty view when the filter matches nothing", () => {
    render(<AgentRoster agents={[{ name: "Reviewer", status: "idle" }]} showFilter />)
    fireEvent.click(screen.getByRole("button", { name: "done" }))
    const empty = screen.getByText("No agents in this view")
    expect(empty.className).toContain("s02-pop-in")
    expect(empty.className).toContain("motion-reduce:animate-none")
  })

  it("stages the filter pill and row press with reduced-motion fallbacks", () => {
    const { container } = render(<AgentRoster agents={AGENTS} showFilter onSelect={() => undefined} />)
    // The suite reports reduced motion, so the pill must render static.
    expect(container.querySelector('[data-motion="static"]')).toBeTruthy()
    expect(container.querySelector('[data-motion="layout"]')).toBeNull()

    const row = container.querySelector("button[aria-selected]")
    expect(row?.className).toContain("active:scale-[0.995]")
    expect(row?.className).toContain("motion-reduce:active:scale-100")
    expect(row?.className).toContain("focus-visible:ring-3")
    expect(row?.className).toContain("min-h-11")
  })
})

describe("AgentRosterExample", () => {
  it("selects a row and updates the readout", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Explorer/ }))
    expect(screen.getByText(/Selected .* Explorer/)).toBeTruthy()
  })
})
