import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AgentCrew } from "./agent-crew"
import Example from "./examples/agent-crew"

const LEAD = { name: "Atlas", role: "Crew lead", status: "running" as const, task: "Coordinating" }
const MEMBERS = [
  { name: "Explorer", status: "complete" as const, task: "Mapped 14 files" },
  { name: "Builder", status: "running" as const, task: "Merging panels", progress: 42 },
]

describe("AgentCrew", () => {
  it("renders the lead and member cards", () => {
    render(<AgentCrew lead={LEAD} members={MEMBERS} />)
    expect(screen.getAllByText("Atlas").length).toBeGreaterThan(0)
    expect(screen.getByText("Explorer")).toBeTruthy()
    expect(screen.getByText("Builder")).toBeTruthy()
  })

  it("selects a member, moves the pressed state and re-pops the summary", () => {
    const onSelectMember = vi.fn()
    const { container } = render(
      <AgentCrew lead={LEAD} members={MEMBERS} onSelectMember={onSelectMember} />,
    )
    const explorer = screen.getByRole("button", { name: /Explorer/ })
    fireEvent.click(explorer)

    expect(onSelectMember).toHaveBeenCalledWith(expect.objectContaining({ name: "Explorer" }))
    expect(explorer.getAttribute("aria-pressed")).toBe("true")
    expect(explorer.getAttribute("data-selected")).toBe("true")
    const summary = container.querySelector('[data-member="Explorer"]')
    expect(summary?.className).toContain("s02-pop-in")
    expect(summary?.textContent).toContain("Mapped 14 files")
  })

  it("stages the member list entrance and keyed status pills", () => {
    const { container } = render(<AgentCrew lead={LEAD} members={MEMBERS} />)
    expect(container.querySelector(".s02-list-in")).toBeTruthy()
    expect(container.querySelector('[data-selected]')).toBeTruthy()
    expect(container.querySelector("button [data-slot=\"agent-status-pill\"]")?.parentElement?.className).toContain(
      "s02-check-pop",
    )
  })

  it("keeps the progress fill on the smooth easing and hues it by status", () => {
    const { container } = render(<AgentCrew lead={LEAD} members={MEMBERS} />)
    expect(container.querySelector('[data-slot="progress"]')?.className).toContain(
      "[&_[data-slot=progress-indicator]]:ease-[var(--ease-smooth)]",
    )
    const running = container.querySelector('button[data-status="running"]')
    expect(running?.className).toContain(
      "data-[status=running]:[&_[data-slot=progress-indicator]]:bg-rx-sky",
    )
  })

  it("renders the canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(container.textContent).toContain("Subagents")
  })
})
