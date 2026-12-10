import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AgentFleetItem } from "./agent-fleet-item"
import { agentFleetItemVariants } from "./agent-fleet-item.variants"
import Example from "./examples/agent-fleet-item"

const AGENT = {
  name: "Researcher",
  status: "running" as const,
  host: "gpu-07",
  version: "v1.4.2",
  uptime: "06:12:44",
  load: 72,
}

describe("AgentFleetItem", () => {
  it("renders host meta and a load meter", () => {
    render(
      <ul>
        <AgentFleetItem agent={AGENT} />
      </ul>,
    )
    expect(screen.getByText(/gpu-07/)).toBeTruthy()
    const meter = screen.getByRole("meter", { name: "Researcher load" })
    expect(meter.getAttribute("aria-valuenow")).toBe("72")
    expect(screen.getByText("72%")).toBeTruthy()
  })

  it("clamps load into range", () => {
    render(
      <ul>
        <AgentFleetItem agent={{ ...AGENT, load: 140 }} />
      </ul>,
    )
    expect(screen.getByRole("meter").getAttribute("aria-valuenow")).toBe("100")
  })

  it("fires onSelect", () => {
    const onSelect = vi.fn()
    render(
      <ul>
        <AgentFleetItem agent={AGENT} onSelect={onSelect} />
      </ul>,
    )
    fireEvent.click(screen.getByRole("button", { name: /Researcher/ }))
    expect(onSelect).toHaveBeenCalledWith(AGENT)
  })

  it("selected variant uses the muted well", () => {
    expect(agentFleetItemVariants({ selected: true })).toContain("bg-muted/80")
  })

  it("example selection follows the clicked row", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Scout/ }))
    expect(screen.getByText("SELECTED / SCOUT")).toBeTruthy()
  })

  it("animates the load meter to its final width", () => {
    render(
      <ul>
        <AgentFleetItem agent={AGENT} />
      </ul>,
    )
    const fill = document.querySelector('[data-slot="agent-fleet-load-fill"]')
    expect(fill?.className).toContain("transition-[width]")
    expect((fill as HTMLElement).style.width).toBe("72%")
  })

  it("keeps the row-action arrow focusable, not hover-only", () => {
    render(
      <ul>
        <AgentFleetItem agent={AGENT} onSelect={() => {}} />
      </ul>,
    )
    const arrow = document.querySelector("svg")
    expect(arrow?.getAttribute("class")).toContain("group-hover:opacity-100")
    expect(arrow?.getAttribute("class")).toContain("group-focus-visible:opacity-100")
  })

  it("marks the selected row and exposes press feedback", () => {
    const onSelect = vi.fn()
    render(
      <ul>
        <AgentFleetItem agent={AGENT} selected onSelect={onSelect} />
      </ul>,
    )
    const button = screen.getByRole("button", { name: /Researcher/ })
    expect(button.getAttribute("aria-pressed")).toBe("true")
    expect(button.className).toContain("active:scale-[0.99]")
    expect(button.className).toContain("max-sm:min-h-11")
    expect(document.querySelector('[data-slot="agent-fleet-item"]')?.getAttribute("data-selected")).toBe("true")
  })
})
