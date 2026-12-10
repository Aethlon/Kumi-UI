import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { AgentRow } from "./agent-row"
import { agentRowMainVariants, agentRowVariants } from "./agent-row.variants"
import Example from "./examples/agent-row"

afterEach(cleanup)

describe("AgentRow", () => {
  it("renders name, task, meta and the status pill", () => {
    const { container } = render(
      <AgentRow name="Atlas" role="Indexer" task="Indexing sources" meta="RUN #A013F" status="running" />,
    )
    expect(screen.getByText("Atlas")).toBeTruthy()
    expect(screen.getByText("Indexing sources")).toBeTruthy()
    expect(screen.getByText("RUN #A013F")).toBeTruthy()
    expect(screen.getByText("Running")).toBeTruthy()
    expect(container.querySelector('[data-slot="agent-row"]')?.getAttribute("data-status")).toBe("running")
  })

  it("makes the body a button only when onSelect is provided", () => {
    const onSelect = vi.fn()
    render(<AgentRow name="Atlas" selected onSelect={onSelect} actions={<span>tail</span>} />)
    const button = screen.getByRole("button", { name: "Atlas" })
    expect(button.getAttribute("aria-current")).toBe("true")
    fireEvent.click(button)
    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(screen.getByText("tail")).toBeTruthy()
  })

  it("exposes token-only variants", () => {
    expect(agentRowVariants({ variant: "default" })).toContain("border-border/35")
    expect(agentRowVariants({ state: "selected" })).toContain("bg-accent/70")
    expect(agentRowMainVariants({ interactive: true })).toContain("focus-visible:ring-3")
  })
})

describe("AgentRowExample", () => {
  it("selects rows and pins without nesting buttons", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Beacon" }))
    expect(screen.getByText(/Selected \/ Beacon/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Pin Beacon" }))
    expect(screen.getByText(/pinned Beacon/)).toBeTruthy()
  })
})
