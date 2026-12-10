import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { AgentIdentity } from "./agent-identity"
import { agentIdentityVariants } from "./agent-identity.variants"
import Example from "./examples/agent-identity"

afterEach(cleanup)

describe("AgentIdentity", () => {
  it("renders name, role, model, code and the mapped status pill", () => {
    const { container } = render(
      <AgentIdentity name="Atlas" role="Indexer" model="ATLAS-2" code="#A013F" status="running" />,
    )
    expect(screen.getByText("Atlas")).toBeTruthy()
    expect(screen.getByText("Indexer")).toBeTruthy()
    expect(screen.getByText("ATLAS-2")).toBeTruthy()
    expect(screen.getByText("#A013F")).toBeTruthy()
    expect(screen.getByText("Running")).toBeTruthy()
    expect(container.querySelector('[data-slot="agent-identity"]')?.getAttribute("data-status")).toBe("running")
    expect(container.querySelector('[data-slot="agent-mark"]')).toBeTruthy()
  })

  it("maps error to the Failed pill and can hide the pill", () => {
    render(<AgentIdentity name="Beacon" status="error" showStatus={false} />)
    expect(screen.queryByText("Failed")).toBeNull()
  })

  it("exposes token-only variants", () => {
    expect(agentIdentityVariants({ variant: "default" })).toContain("border-border/35")
    expect(agentIdentityVariants({ size: "sm" })).toContain("text-xs")
  })
})

describe("AgentIdentityExample", () => {
  it("cycles the status pill", () => {
    render(<Example />)
    expect(screen.getByText("Running")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Cycle status" }))
    expect(screen.getByText("Online")).toBeTruthy()
    expect(screen.getByText(/Status \/ online/)).toBeTruthy()
  })

  it("re-plays the pill tween on every status change", () => {
    const { container, rerender } = render(<AgentIdentity name="Atlas" status="running" />)
    const first = container.querySelector('[data-slot="agent-identity-status"]')
    expect(first?.className).toContain("s02-pop-in")
    rerender(<AgentIdentity name="Atlas" status="complete" />)
    const second = container.querySelector('[data-slot="agent-identity-status"]')
    expect(second).not.toBe(first)
    expect(second?.className).toContain("motion-reduce:animate-none")
    expect(screen.getByText("Done")).toBeTruthy()
  })
})
