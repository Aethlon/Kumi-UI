import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AgentFleet } from "./agent-fleet"
import type { AgentFleetAgent } from "./agent-fleet"
import Example from "./examples/agent-fleet"

const AGENTS: AgentFleetAgent[] = [
  {
    name: "Orchestrator",
    role: "Plans and delegates",
    status: "running",
    subagents: 2,
    steps: [
      { label: "Researcher", detail: "DONE", status: "complete" },
      { label: "Coder", detail: "STEP 3/5", status: "running" },
    ],
  },
  {
    name: "Reviewer",
    role: "Checks the diff",
    status: "paused",
    steps: [{ label: "Diff reader", detail: "QUEUED", status: "paused" }],
  },
]

describe("agent-fleet", () => {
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

  it("switches the active lead and re-stages its branch cards", () => {
    const { container } = render(<AgentFleet agents={AGENTS} />)
    const branches = () => container.querySelector('[data-slot="agent-fleet-branches"]')

    expect(screen.getByRole("button", { name: /Orchestrator/ }).getAttribute("aria-expanded")).toBe("true")
    expect(branches()?.querySelector(".s02-list-in")).toBeTruthy()
    expect(screen.getByText("Researcher")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: /Reviewer/ }))
    expect(screen.getByRole("button", { name: /Reviewer/ }).getAttribute("aria-expanded")).toBe("true")
    expect(screen.getByRole("button", { name: /Orchestrator/ }).getAttribute("aria-expanded")).toBe("false")
    expect(screen.getByText("Diff reader")).toBeTruthy()
  })

  it("collapses the selected lead back to the rail", () => {
    render(<AgentFleet agents={AGENTS} />)
    const first = screen.getByRole("button", { name: /Orchestrator/ })
    fireEvent.click(first)
    expect(first.getAttribute("aria-expanded")).toBe("false")
    expect(first.getAttribute("aria-pressed")).toBe("false")
  })

  it("carries press feedback, touch sizing and staggered header counts", () => {
    const { container } = render(<AgentFleet agents={AGENTS} />)
    const row = screen.getByRole("button", { name: /Orchestrator/ })
    expect(row.className).toContain("active:scale-[0.99]")
    expect(row.className).toContain("max-sm:min-h-11")
    const headerCounts = container.querySelectorAll(".s02-pop-in")
    expect(headerCounts.length).toBeGreaterThan(0)
  })
})
