import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AgentFindings, type AgentFinding, type SwarmAgentProgress } from "./agent-findings"
import Example from "./examples/agent-findings"

const AGENTS: SwarmAgentProgress[] = [
  { agent: "Researcher", progress: 1, status: "complete" },
  { agent: "Coder", progress: 0.64, status: "running" },
]

const FINDINGS: AgentFinding[] = [
  { id: "f1", agent: "Researcher", severity: "crit", text: "Retry loop has no backoff cap.", time: "08:41:52" },
  { id: "f2", agent: "Coder", severity: "warn", text: "Legacy retry path still reachable.", time: "08:44:17" },
  { id: "f3", agent: "Reviewer", severity: "info", text: "Rollback note missing.", time: "08:45:03" },
]

describe("agent-findings", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Example />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })

  it("filters the feed by severity with an animated tab state", () => {
    render(<AgentFindings agents={AGENTS} findings={FINDINGS} />)
    const warnTab = screen.getByRole("tab", { name: "warn" })
    fireEvent.click(warnTab)
    expect(warnTab.getAttribute("aria-selected")).toBe("true")
    expect(warnTab.hasAttribute("data-active")).toBe(true)
    expect(screen.getByText("Legacy retry path still reachable.")).toBeTruthy()
    expect(screen.queryByText("Retry loop has no backoff cap.")).toBeNull()
  })

  it("stages dismissal before removing a finding", () => {
    const onDismissFinding = vi.fn()
    const { container } = render(
      <AgentFindings agents={AGENTS} findings={FINDINGS} onDismissFinding={onDismissFinding} />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Dismiss finding f1" }))
    expect(onDismissFinding).toHaveBeenCalledWith("f1")
    const item = container.querySelector("li")
    expect(item?.getAttribute("data-state")).toBe("exiting")
    expect(item?.className).toContain("s02-pop-out")
    expect(screen.getByRole("button", { name: "Dismiss finding f1" }).hasAttribute("disabled")).toBe(true)
    // Still mounted while the exit tween runs; no instant unmount.
    expect(screen.getByText("Retry loop has no backoff cap.")).toBeTruthy()
  })

  it("fills swarm progress with a transition, not a snap", () => {
    const { container } = render(<AgentFindings agents={AGENTS} findings={FINDINGS} />)
    expect(screen.getByText("64%")).toBeTruthy()
    const indicator = container.querySelector('[data-slot="progress-indicator"]')
    expect(indicator?.className).toContain("transition-[width]")
  })

  it("keeps filter targets at 44px on touch", () => {
    render(<AgentFindings agents={AGENTS} findings={FINDINGS} />)
    expect(screen.getByRole("tab", { name: "all" }).className).toContain("max-sm:min-h-11")
  })
})
