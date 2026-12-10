import { fireEvent, render, screen, within } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AgentInbox, type AgentInboxItem } from "./agent-inbox"
import Example from "./examples/agent-inbox"

const ITEMS: AgentInboxItem[] = [
  {
    id: "1",
    title: "Deploy relay",
    detail: "Full rollout details",
    kind: "approval",
    agent: "Atlas",
    steps: ["Built image", "Ran canaries"],
    touches: ["infra/eu-west.tf"],
  },
  { id: "2", title: "Pick region", detail: "eu-west or us-east", kind: "question", agent: "Scout" },
  { id: "3", title: "Trace ingest failed", detail: "Dead-letter buffer at 85%", kind: "error", agent: "Relay" },
]

describe("agent-inbox", () => {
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

  it("expands a row with an inline reveal and collapses it again", () => {
    const { container } = render(<AgentInbox items={ITEMS} />)
    const row = screen.getByRole("button", { name: "Approval: Deploy relay" })
    const detail = container.querySelector('[data-slot="agent-inbox-detail"]')
    expect(detail?.className).toContain("[grid-template-rows:0fr]")

    fireEvent.click(row)
    expect(row.getAttribute("aria-expanded")).toBe("true")
    expect(detail?.getAttribute("data-open")).toBe("true")
    expect(detail?.className).toContain("[grid-template-rows:1fr]")
    expect(detail?.className).toContain("transition-[grid-template-rows,opacity]")

    fireEvent.click(row)
    expect(row.getAttribute("aria-expanded")).toBe("false")
    expect(detail?.className).toContain("[grid-template-rows:0fr]")
  })

  it("approves, updates progress, filters and undoes", () => {
    const onDecide = vi.fn()
    render(<AgentInbox items={ITEMS} onDecide={onDecide} />)
    fireEvent.click(screen.getByRole("button", { name: "Approval: Deploy relay" }))
    fireEvent.click(screen.getByRole("button", { name: "Approve" }))
    expect(onDecide).toHaveBeenCalledWith("1", true)
    expect(screen.getByText(/Approved/)).toBeTruthy()
    const progress = screen.getByRole("progressbar", { name: "1 of 3 handled" })
    expect(Number(progress.getAttribute("aria-valuenow"))).toBeCloseTo(33.33, 1)

    fireEvent.click(screen.getByRole("tab", { name: /Handled/ }))
    expect(screen.getAllByText(/Approved/).length).toBeGreaterThan(0)

    fireEvent.click(screen.getByRole("button", { name: "Undo" }))
    expect(screen.getByRole("tab", { name: /Pending/ }).textContent).toContain("3")
  })

  it("switches to the board view with kind indicators and decisions", () => {
    render(<AgentInbox items={ITEMS} defaultView="board" />)
    const cards = document.querySelectorAll('[data-state="pending"]')
    expect(cards.length).toBe(3)
    const approvalCard = screen.getByText("Deploy relay").closest("div[data-state]") as HTMLElement
    expect(within(approvalCard).getByText("Atlas")).toBeTruthy()
    expect(approvalCard.querySelector(".bg-rx-sky")).toBeTruthy()
    fireEvent.click(within(approvalCard).getByRole("button", { name: "Reject" }))
    expect(approvalCard.getAttribute("data-state")).toBe("rejected")
  })

  it("keeps view and filter controls at 44px on touch", () => {
    render(<AgentInbox items={ITEMS} />)
    expect(screen.getByRole("button", { name: "List view" }).className).toContain("max-sm:size-11")
    expect(screen.getByRole("tab", { name: /All/ }).className).toContain("max-sm:min-h-11")
  })
})
