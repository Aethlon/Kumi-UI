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
})

describe("AgentPresenceExample", () => {
  it("cycles connectivity", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Cycle presence" }))
    expect(screen.getAllByText("Busy").length).toBeGreaterThanOrEqual(1)
  })
})
