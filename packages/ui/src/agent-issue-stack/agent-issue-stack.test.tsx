import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AgentIssueStack, type AgentIssueItem } from "./agent-issue-stack"
import Example from "./examples/agent-issue-stack"

const ISSUES: AgentIssueItem[] = [
  { id: "iss-1", title: "Unbounded retry storm", kind: "bug", priority: "P0", agent: "Patcher", usersAffected: 1420 },
  { id: "iss-2", title: "Missing CSRF guard", kind: "security", priority: "P1", agent: "Security", usersAffected: 380 },
]

describe("agent-issue-stack", () => {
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

  it("pages through the stack and re-stages each card", () => {
    const { container } = render(<AgentIssueStack issues={ISSUES} />)
    expect(container.querySelector('[data-issue-id="iss-1"]')).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Next issue" }))
    const next = container.querySelector('[data-issue-id="iss-2"]')
    expect(next).toBeTruthy()
    expect(next?.className).toContain("s02-pop-in")
    fireEvent.click(screen.getByRole("button", { name: "Previous issue" }))
    expect(container.querySelector('[data-issue-id="iss-1"]')).toBeTruthy()
  })

  it("dismisses, clears and restores the stack", () => {
    const { container } = render(<AgentIssueStack issues={ISSUES} />)
    fireEvent.click(screen.getByRole("button", { name: "Dismiss Unbounded retry storm" }))
    expect(container.querySelector('[data-issue-id="iss-2"]')).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Dismiss Missing CSRF guard" }))
    expect(screen.getByText("Issue stack clear")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Restore/ }))
    expect(container.querySelector('[data-issue-id="iss-1"]')).toBeTruthy()
  })

  it("keeps icon controls at 44px on touch", () => {
    render(<AgentIssueStack issues={ISSUES} />)
    expect(screen.getByRole("button", { name: "Next issue" }).className).toContain("max-sm:size-11")
    expect(screen.getByRole("button", { name: "Dismiss Unbounded retry storm" }).className).toContain("max-sm:size-11")
  })
})
