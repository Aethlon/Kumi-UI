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

  it("example menu action updates the readout", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Open menu for Researcher" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Inspect details/ }))
    expect(screen.getByText("LAST ACTION / INSPECT")).toBeTruthy()
  })
})
