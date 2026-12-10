import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { AgentStatus } from "./agent-status"
import { agentStatusVariants } from "./agent-status.variants"
import Example from "./examples/agent-status"

afterEach(cleanup)

describe("AgentStatus", () => {
  it("renders a pill with the mapped label by default", () => {
    const { container } = render(<AgentStatus status="error" />)
    expect(screen.getByText("Failed")).toBeTruthy()
    expect(container.querySelector('[data-slot="agent-status"]')?.getAttribute("data-display")).toBe("pill")
    expect(screen.getByRole("status").getAttribute("aria-label")).toBe("Failed")
  })

  it("renders inline and dot densities through the shared indicator", () => {
    render(<AgentStatus status="complete" display="inline" />)
    expect(screen.getByText("Done")).toBeTruthy()
    cleanup()
    const { container } = render(<AgentStatus status="paused" display="dot" label="Held" />)
    expect(container.querySelector('[data-slot="status-indicator"]')).toBeTruthy()
    expect(screen.getByText("Held")).toBeTruthy()
  })

  it("exposes token-only variants", () => {
    expect(agentStatusVariants({ display: "inline" })).toContain("text-muted-foreground")
    expect(agentStatusVariants({ size: "sm" })).toContain("text-xs")
  })

  it("re-keys the indicator so status changes fade instead of snapping", () => {
    const { container, rerender } = render(<AgentStatus status="running" />)
    expect(container.querySelector('[data-slot="agent-status"]')?.getAttribute("data-status")).toBe("running")
    expect(
      container.querySelector('[data-slot="agent-status-pill"]')?.parentElement?.className,
    ).toContain("animate-[s02-fade-in_200ms_var(--ease-snappy)]")

    rerender(<AgentStatus status="complete" />)
    expect(screen.getByText("Done")).toBeTruthy()
    expect(container.querySelector('[data-slot="agent-status"]')?.getAttribute("data-status")).toBe("complete")

    rerender(<AgentStatus status="error" display="inline" />)
    expect(container.querySelector('[data-slot="status-indicator"]')?.getAttribute("data-status")).toBe("error")
    expect(screen.getByText("Failed")).toBeTruthy()
  })
})

describe("AgentStatusExample", () => {
  it("cycles all three densities together", () => {
    render(<Example />)
    expect(screen.getAllByText("Running").length).toBeGreaterThanOrEqual(2)
    fireEvent.click(screen.getByRole("button", { name: "Cycle status" }))
    expect(screen.getAllByText("Online").length).toBeGreaterThanOrEqual(2)
  })
})
