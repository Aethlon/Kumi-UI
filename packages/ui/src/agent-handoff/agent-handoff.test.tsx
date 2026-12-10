import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AgentHandoff } from "./agent-handoff"
import Example from "./examples/agent-handoff"

const HANDOFFS = [
  {
    from: "Planner",
    to: "Researcher",
    summary: "Passed the reproducer.",
    kept: ["trace-id", "retry.ts"],
    dropped: ["raw-env-dump"],
  },
  {
    from: "Researcher",
    to: "Patcher",
    summary: "Sent the backoff spec.",
    kept: ["root-cause", "unit-spec", "backoff-cap"],
    dropped: [],
  },
]

describe("agent-handoff", () => {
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

  it("switches the active relay and replays its staged detail", () => {
    const { container } = render(<AgentHandoff handoffs={HANDOFFS} />)
    const firstDetail = container.querySelector('[data-slot="agent-handoff-detail"]')
    expect(firstDetail?.className).toContain("s02-pop-in")
    expect(screen.getByText("Passed the reproducer.")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: /Researcher.*Patcher/ }))
    const secondDetail = container.querySelector('[data-slot="agent-handoff-detail"]')
    expect(secondDetail).not.toBe(firstDetail)
    expect(screen.getByText("Sent the backoff spec.")).toBeTruthy()
    expect(screen.getByRole("button", { name: /Researcher.*Patcher/ }).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByRole("button", { name: /Planner.*Researcher/ }).getAttribute("aria-pressed")).toBe("false")
  })

  it("keeps relay targets and badge entrances motion-safe", () => {
    const { container } = render(<AgentHandoff handoffs={HANDOFFS} />)
    const button = screen.getByRole("button", { name: /Planner.*Researcher/ })
    expect(button.className).toContain("min-h-11")
    expect(button.className).toContain("active:scale-[0.99]")
    expect(container.querySelectorAll(".s02-list-in").length).toBeGreaterThan(0)
  })
})
