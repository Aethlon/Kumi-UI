import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AgentProfile } from "./agent-profile"
import { agentProfileVariants } from "./agent-profile.variants"
import Example from "./examples/agent-profile"

describe("AgentProfile", () => {
  it("renders identity, status and telemetry meta", () => {
    render(
      <AgentProfile
        name="Researcher"
        role="Web research"
        idLabel="#A013F"
        status="running"
        meta={[{ label: "Model", value: "spark-4" }]}
      />,
    )
    expect(screen.getByText("Researcher")).toBeTruthy()
    expect(screen.getByText("Web research")).toBeTruthy()
    expect(screen.getByText("#A013F")).toBeTruthy()
    expect(screen.getByText("Running")).toBeTruthy()
    expect(screen.getByText("spark-4")).toBeTruthy()
  })

  it("renders the actions slot", () => {
    const onClick = vi.fn()
    render(<AgentProfile name="Researcher" actions={<button type="button" onClick={onClick}>Inspect</button>} />)
    fireEvent.click(screen.getByRole("button", { name: "Inspect" }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("panel variant keeps the hairline border", () => {
    expect(agentProfileVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("animates the status change and honours reduced motion", () => {
    const { container } = render(<AgentProfile name="Researcher" status="running" />)
    const status = () => container.querySelector('[data-slot="agent-profile-status"]')
    expect(status()?.className).toContain("s02-pop-in")
    expect(status()?.className).toContain("motion-reduce:animate-none")
    expect(container.querySelector('[data-slot="agent-profile"]')?.getAttribute("data-status")).toBe("running")
  })

  it("keeps the actions slot from squeezing the identity at 390px", () => {
    const { container } = render(
      <AgentProfile name="Researcher" actions={<button type="button">Inspect</button>} />,
    )
    expect(container.querySelector('[data-slot="agent-profile-actions"]')?.className).toContain("ml-auto")
  })

  it("example menu action updates the readout", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-living]")?.getAttribute("data-living")).toBe("static")
    fireEvent.click(screen.getByRole("button", { name: "Open menu for Researcher" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Inspect details/ }))
    expect(screen.getByText(/LAST ACTION \/ INSPECT/)).toBeTruthy()
  })
})
