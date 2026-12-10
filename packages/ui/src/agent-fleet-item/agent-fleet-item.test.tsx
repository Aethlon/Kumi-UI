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
})
