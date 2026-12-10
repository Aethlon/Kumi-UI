import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { RunProgress } from "./run-progress"
import { runProgressVariants } from "./run-progress.variants"
import Example from "./examples/run-progress"

describe("RunProgress", () => {
  it("clamps percent and shows steps plus eta", () => {
    render(<RunProgress value={140} phase="Drafting" stepsDone={15} stepsTotal={12} etaLabel="~1 MIN" />)
    expect(screen.queryByText("140%")).toBeNull()
    expect(screen.getByText(/100/)).toBeTruthy()
    expect(screen.getByText("STEP 12 / 12")).toBeTruthy()
    expect(screen.getByText("~1 MIN")).toBeTruthy()
  })

  it("renders phases with their states", () => {
    render(
      <RunProgress
        value={40}
        phases={[
          { label: "Plan", state: "done" },
          { label: "Draft", state: "active" },
          { label: "Verify", state: "pending" },
        ]}
      />,
    )
    expect(screen.getByText("Plan")).toBeTruthy()
    expect(screen.getByText("Draft")).toBeTruthy()
    expect(screen.getByText("Verify")).toBeTruthy()
    expect(screen.getAllByText(/^(done|active|pending)$/i)).toHaveLength(3)
  })

  it("supports the quiet variant", () => {
    expect(runProgressVariants({ variant: "quiet" })).toContain("bg-transparent")
    render(<RunProgress variant="quiet" value={0} />)
    expect(screen.getByText("NO STEPS YET")).toBeTruthy()
  })

  it("example advance button moves the percent", () => {
    render(<Example />)
    expect(screen.getByText(/VALUE \/ 35%/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Advance/ }))
    expect(screen.getByText(/VALUE \/ 50%/)).toBeTruthy()
  })

  it("exposes status and rolls the numeric readout to the new value", () => {
    const { container, rerender } = render(<RunProgress value={40} />)
    const section = container.querySelector('[data-slot="run-progress"]') as HTMLElement
    expect(section.getAttribute("data-status")).toBe("running")
    expect(screen.getByText("40")).toBeTruthy()

    rerender(<RunProgress value={100} />)
    expect(section.getAttribute("data-status")).toBe("done")
    expect(screen.getByText("100")).toBeTruthy()

    rerender(<RunProgress value={0} />)
    expect(section.getAttribute("data-status")).toBe("idle")
  })

  it("drives the fill with the smooth progress tween and animates phase states", () => {
    const { container } = render(
      <RunProgress
        value={50}
        phases={[
          { label: "Plan", state: "done" },
          { label: "Draft", state: "active" },
        ]}
      />,
    )
    const progress = container.querySelector('[data-slot="progress"]') as HTMLElement
    expect(progress.className).toContain("[&_[data-slot=progress-indicator]]:ease-[var(--ease-smooth)]")
    expect(progress.className).toContain("motion-reduce:[&_[data-slot=progress-indicator]]:transition-none")

    const active = container.querySelector('[data-phase-state="active"]') as HTMLElement
    expect(active.querySelector(".s02-breathe")).toBeTruthy()
    const done = container.querySelector('[data-phase-state="done"]') as HTMLElement
    expect(done.querySelector("svg")?.getAttribute("class")).toContain("motion-safe:animate")
  })
})
