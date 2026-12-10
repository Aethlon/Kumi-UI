/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ExecutionControls } from "./execution-controls"
import Example from "./examples/execution-controls"

const Story = () => <Example />

describe("execution-controls", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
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

  it("toggles running and paused with an animated status swap", () => {
    const onPause = vi.fn()
    const onResume = vi.fn()
    const { container } = render(<ExecutionControls onPause={onPause} onResume={onResume} />)
    const toolbar = screen.getByRole("toolbar", { name: "Execution controls" })
    expect(toolbar.getAttribute("data-state")).toBe("running")
    expect(container.querySelector('[data-slot="status-indicator"]')?.getAttribute("data-status")).toBe("running")
    // §7: brand + breathe is the live/running path only.
    expect(container.querySelector('[data-status="running"] [aria-hidden]')?.className).toContain("bg-brand")
    expect(container.querySelector('[data-status="running"] [aria-hidden]')?.className).toContain("s02-breathe")
    expect(screen.getByText("Running")).toBeTruthy()
    expect(container.innerHTML).toContain("s02-item-in")

    fireEvent.click(screen.getByRole("button", { name: "Pause" }))
    expect(onPause).toHaveBeenCalledTimes(1)
    expect(toolbar.getAttribute("data-state")).toBe("paused")
    expect(container.querySelector('[data-slot="status-indicator"]')?.getAttribute("data-status")).toBe("paused")
    // A paused run is not live: amber (needs attention), no breathe, and the
    // printed PAUSED word carries the state alongside the color.
    const pausedDot = container.querySelector('[data-status="paused"] [aria-hidden]')?.className
    expect(pausedDot).toContain("bg-rx-amber")
    expect(pausedDot).not.toContain("bg-brand")
    expect(pausedDot).not.toContain("s02-breathe")
    expect(screen.getByText("Paused")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Resume" }))
    expect(onResume).toHaveBeenCalledTimes(1)
    expect(toolbar.getAttribute("data-state")).toBe("running")
  })

  it("keeps 44px touch targets on the controls", () => {
    render(<ExecutionControls onPause={vi.fn()} onCancel={vi.fn()} onRetry={vi.fn()} />)
    for (const name of ["Pause", "Retry", "Cancel"]) {
      expect(screen.getByRole("button", { name }).className).toContain("min-h-11")
    }
  })
})
