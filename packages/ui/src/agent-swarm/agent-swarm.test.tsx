import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AgentSwarm } from "./agent-swarm"
import { agentSwarmVariants } from "./agent-swarm.variants"
import Example from "./examples/agent-swarm"

describe("AgentSwarm", () => {
  it("renders counts derived from member statuses", () => {
    render(<AgentSwarm />)
    expect(screen.getByText("Launch swarm")).toBeTruthy()
    expect(screen.getByText(/3 MEMBERS · 1 RUNNING/)).toBeTruthy()
    expect(screen.getByText("Researcher")).toBeTruthy()
  })

  it("reports member chip selection", () => {
    const onSelectMember = vi.fn()
    render(<AgentSwarm onSelectMember={onSelectMember} />)
    fireEvent.click(screen.getByRole("button", { name: /Scout/ }))
    expect(onSelectMember).toHaveBeenCalledWith(expect.objectContaining({ name: "Scout" }))
  })

  it("shows an empty state with no members", () => {
    render(<AgentSwarm members={[]} />)
    expect(screen.getByText("NO MEMBERS IN THIS SWARM")).toBeTruthy()
  })

  it("panel variant keeps the hairline border", () => {
    expect(agentSwarmVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("example selection follows the clicked member", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Scribe/ }))
    expect(screen.getByText("SELECTED MEMBER / SCRIBE")).toBeTruthy()
  })
})
