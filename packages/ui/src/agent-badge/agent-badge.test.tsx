import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { AgentBadge } from "./agent-badge"
import { agentBadgeVariants } from "./agent-badge.variants"
import Example from "./examples/agent-badge"

afterEach(cleanup)

describe("AgentBadge", () => {
  it("renders the status pill for a bare status", () => {
    const { container } = render(<AgentBadge status="complete" />)
    expect(screen.getByText("Done")).toBeTruthy()
    expect(container.querySelector('[data-slot="agent-badge"]')?.getAttribute("data-status")).toBe("complete")
    expect(container.querySelector('[data-slot="agent-status-pill"]')).toBeTruthy()
  })

  it("renders a tonal model badge and lets label win over status", () => {
    render(<AgentBadge model="ATLAS-2" tone="violet" />)
    expect(screen.getByText("ATLAS-2")).toBeTruthy()
    cleanup()
    render(<AgentBadge status="error" label="RETRY" tone="rose" />)
    expect(screen.getByText("RETRY")).toBeTruthy()
    expect(screen.queryByText("Failed")).toBeNull()
  })

  it("exposes token-only variants", () => {
    expect(agentBadgeVariants({ tone: "brand" })).toContain("text-brand")
    expect(agentBadgeVariants({ size: "sm" })).toContain("text-[0.6rem]")
  })

  it("replays the status entrance when the status changes", () => {
    const { container, rerender } = render(<AgentBadge status="running" />)
    const first = container.querySelector('[data-slot="agent-badge"]')
    expect(first?.className).toContain("s02-check-pop")
    rerender(<AgentBadge status="error" />)
    const second = container.querySelector('[data-slot="agent-badge"]')
    expect(second?.getAttribute("data-status")).toBe("error")
    expect(second).not.toBe(first)
    expect(second?.querySelector('[data-slot="agent-status-pill"]')?.className).toContain(
      "duration-200",
    )
  })
})

describe("AgentBadgeExample", () => {
  it("cycles status and model tone", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getByText("Running")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Cycle status" }))
    expect(screen.getByText("Online")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Cycle model tone" }))
    expect(screen.getByText(/violet/)).toBeTruthy()
  })
})
