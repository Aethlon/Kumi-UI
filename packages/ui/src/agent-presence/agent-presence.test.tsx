import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { AgentPresence } from "./agent-presence"
import { agentPresenceVariants } from "./agent-presence.variants"
import Example from "./examples/agent-presence"

afterEach(cleanup)

describe("AgentPresence", () => {
  it("renders the presence word, detail and accessible label", () => {
    const { container } = render(<AgentPresence presence="offline" detail="LAST SEEN 08:42" />)
    expect(screen.getAllByText("Offline").length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText("LAST SEEN 08:42")).toBeTruthy()
    const root = container.querySelector('[data-slot="agent-presence"]')
    expect(root?.getAttribute("data-presence")).toBe("offline")
    expect(root?.getAttribute("aria-label")).toBe("Offline")
  })

  it("keeps a screen-reader label in dot-only mode", () => {
    render(<AgentPresence presence="busy" dotOnly />)
    expect(screen.getByText("Busy")).toBeTruthy()
  })

  it("exposes token-only variants", () => {
    expect(agentPresenceVariants({ presence: "online" })).toContain("text-foreground")
    expect(agentPresenceVariants({ presence: "idle" })).toContain("text-muted-foreground")
  })

  it("animates the dot on state change without gating the label", () => {
    const { container, rerender } = render(<AgentPresence presence="online" />)
    const dot = container.querySelector('[data-slot="agent-presence-dot"]')
    // Motion-state evidence: the pop tween is shipped and the hue tween is
    // reduced-motion guarded, never a playback timing assertion.
    expect(dot?.className).toContain("s02-check-pop")
    expect(dot?.className).toContain("transition-[background-color]")
    expect(dot?.className).toContain("motion-reduce:transition-none")

    rerender(<AgentPresence presence="busy" />)
    expect(container.querySelector('[data-slot="agent-presence"]')?.getAttribute("data-presence")).toBe("busy")
    expect(screen.getByText("Busy")).toBeTruthy()
  })
})

describe("AgentPresenceExample", () => {
  it("cycles connectivity and stays static under reduced motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-living]")?.getAttribute("data-living")).toBe("static")
    fireEvent.click(screen.getByRole("button", { name: "Cycle presence" }))
    expect(screen.getAllByText("Busy").length).toBeGreaterThanOrEqual(1)
  })
})
