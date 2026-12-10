import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { WorkerStatus } from "./worker-status"
import { workerStatusVariants } from "./worker-status.variants"
import Example from "./examples/worker-status"

describe("WorkerStatus", () => {
  it("renders the canonical label and dot for a status", () => {
    const { container } = render(<WorkerStatus status="waiting" />)
    const root = container.querySelector('[data-slot="worker-status"]')
    expect(root?.getAttribute("data-status")).toBe("waiting")
    expect(root?.className).toContain("bg-rx-amber/12")
    expect(screen.getByText("Needs you")).toBeTruthy()
  })

  it("supports a custom label and the plain dense appearance", () => {
    const { container } = render(
      <WorkerStatus status="queued" appearance="plain" label="Position 3" />,
    )
    const root = container.querySelector('[data-slot="worker-status"]')
    expect(root?.className).toContain("px-0")
    expect(screen.getByText("Position 3")).toBeTruthy()
  })

  it("exposes token-only variants", () => {
    expect(workerStatusVariants({ status: "done", appearance: "pill" })).toContain(
      "bg-rx-emerald/12",
    )
    expect(workerStatusVariants({ status: "failed" })).toContain("text-rx-rose")
  })

  it("tweens the indicator when the status changes", () => {
    const { container, rerender } = render(<WorkerStatus status="running" />)
    const firstDot = container.querySelector('[data-slot="worker-status-dot"]')
    expect(firstDot?.className).toContain("s02-breathe")

    rerender(<WorkerStatus status="done" />)
    const root = container.querySelector('[data-slot="worker-status"]')
    expect(root?.getAttribute("data-status")).toBe("done")
    expect(root?.className).toContain("motion-reduce:transition-none")

    const wrap = container.querySelector('[data-slot="worker-status-dot-wrap"]')
    expect(wrap?.className).toContain("motion-safe:animate-[s02-check-pop")
    expect(wrap?.className).toContain("motion-reduce:animate-none")

    // Keyed by status: the dot remounts so the entrance tween restarts cleanly.
    const nextDot = container.querySelector('[data-slot="worker-status-dot"]')
    expect(nextDot).not.toBe(firstDot)
    expect(nextDot?.className).not.toContain("s02-breathe")
    expect(screen.getByText("Done")).toBeTruthy()
  })

  it("keeps the status readable when reduced motion is requested", () => {
    // tests/setup.ts reports prefers-reduced-motion: animation utilities are
    // gated behind motion-safe, and the breathe loop collapses to its end state.
    const { container } = render(<WorkerStatus status="waiting" />)
    const root = container.querySelector('[data-slot="worker-status"]')
    expect(root?.className).toContain("motion-reduce:transition-none")
    const wrap = container.querySelector('[data-slot="worker-status-dot-wrap"]')
    expect(wrap?.className).toContain("motion-reduce:animate-none")
    // Content is never gated behind the animation.
    expect(screen.getByText("Needs you")).toBeTruthy()
    expect(root?.getAttribute("data-status")).toBe("waiting")
  })

  it("truncates long labels instead of overflowing its row", () => {
    const { container } = render(<WorkerStatus status="running" label={"A".repeat(120)} />)
    const root = container.querySelector('[data-slot="worker-status"]')
    expect(root?.className).toContain("max-w-full")
    const labelEl = container.querySelector('[data-slot="worker-status-label"]')
    expect(labelEl?.className).toContain("truncate")
  })
})

describe("WorkerStatusExample", () => {
  it("switches the pill when a status button is clicked", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "failed" }))
    expect(screen.getAllByText("Failed").length).toBeGreaterThan(0)
    expect(screen.getByText(/Status: failed/)).toBeTruthy()
  })
})
