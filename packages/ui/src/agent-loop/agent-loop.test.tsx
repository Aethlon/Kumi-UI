import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { AgentLoop } from "./agent-loop"
import Example from "./examples/agent-loop"

afterEach(cleanup)

const STAGES = [
  { id: "plan", label: "Plan", agent: "Planner", status: "done" as const, note: "Scoped" },
  { id: "build", label: "Build", agent: "Coder", status: "running" as const, note: "Editing" },
  { id: "qa", label: "QA", agent: "Tester", status: "pending" as const },
]

describe("AgentLoop", () => {
  it("selects a stage and mirrors it into the live detail bar", () => {
    const { container } = render(<AgentLoop stages={STAGES} />)
    const buttons = [...container.querySelectorAll<HTMLButtonElement>("button[data-stage-id]")]
    expect(buttons[1]?.getAttribute("aria-pressed")).toBe("true")

    fireEvent.click(buttons[2] as HTMLButtonElement)
    expect(buttons[2]?.getAttribute("aria-pressed")).toBe("true")
    const detail = container.querySelector('[data-slot="agent-loop-stage-detail"]')
    expect(detail?.getAttribute("aria-live")).toBe("polite")
    expect(detail?.textContent).toContain("QA")
  })

  it("increments the iteration pill with a keyed pop", () => {
    render(<AgentLoop stages={STAGES} />)
    expect(screen.getByText("Iter 01")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Simulate loop" }))
    expect(screen.getByText("Iter 02")).toBeTruthy()
  })

  it("stages entrance motion and press feedback with reduced-motion escapes", () => {
    const { container } = render(<AgentLoop stages={STAGES} />)
    expect(container.querySelector("ol")?.className).toContain("s02-list-in")

    const stage = container.querySelector<HTMLButtonElement>("button[data-stage-id]")
    expect(stage?.className).toContain("active:scale-[0.98]")
    expect(stage?.className).toContain("motion-reduce:active:scale-100")
    expect(stage?.className).toContain("focus-visible:ring-3")

    const detail = container.querySelector('[data-slot="agent-loop-stage-detail"]')
    expect(detail?.className).toContain("s02-pop-in")
    expect(detail?.className).toContain("motion-reduce:animate-none")
  })

  it("keeps the stage rail scrollable inside itself", () => {
    const { container } = render(
      <AgentLoop stages={STAGES} loops={[{ from: "qa", to: "build", count: 2, reason: "checks" }]} />,
    )
    const scroller = container.querySelector(".overflow-x-auto")
    expect(scroller?.className).toContain("overscroll-x-contain")
    expect(container.querySelector('[data-slot="agent-loop-arcs"]')?.getAttribute("class")).toContain("s02-list-in")
  })

  it("colors stage status on the indicator and pairs it with a word", () => {
    const { container } = render(
      <AgentLoop stages={STAGES} loops={[{ from: "qa", to: "build", count: 2, reason: "checks" }]} />,
    )
    const running = container.querySelector('button[data-stage-id="build"]')
    expect(running?.querySelector(".bg-rx-sky")).toBeTruthy()
    expect(running?.textContent).toContain("running")
    const done = container.querySelector('button[data-stage-id="plan"]')
    expect(done?.querySelector(".bg-rx-emerald")).toBeTruthy()
    expect(done?.textContent).toContain("done")
    const arc = container.querySelector('[data-slot="agent-loop-arcs"] path')
    expect(arc?.getAttribute("stroke")).toBe("var(--rx-amber)")
  })
})

describe("AgentLoopExample", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-living]")?.getAttribute("data-living")).toBe("static")
    expect(screen.getByText("Agent feedback loop")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Simulate loop" })).toBeTruthy()
  })
})
