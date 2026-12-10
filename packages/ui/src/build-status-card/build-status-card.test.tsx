import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { BuildStatusCard } from "./build-status-card"
import type { BuildStep } from "./build-status-card.types"

const STEPS: BuildStep[] = [
  { id: "install", label: "Install dependencies", status: "passed", duration: "42s" },
  { id: "test", label: "Run tests", status: "running" },
  { id: "deploy", label: "Package artifact", status: "pending" },
]

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe("BuildStatusCard", () => {
  it("renders status, duration, branch and steps", () => {
    const { container } = render(
      <BuildStatusCard
        title="CI build"
        branch="main"
        commit="a13f9c2"
        status="running"
        duration="3m 12s"
        steps={STEPS}
      />,
    )
    expect(container.querySelector('[data-slot="build-status-card"]')).toBeTruthy()
    expect(screen.getByText("CI build")).toBeTruthy()
    expect(screen.getByText("main")).toBeTruthy()
    expect(screen.getByText("a13f9c2")).toBeTruthy()
    expect(screen.getByText("3m 12s")).toBeTruthy()
    expect(screen.getByText("1/3 STEPS")).toBeTruthy()
    expect(screen.getByText("Install dependencies")).toBeTruthy()
    expect(screen.getByText("42s")).toBeTruthy()
    expect(screen.getByText("Passed")).toBeTruthy()
    expect(screen.getAllByText("Running").length).toBe(2)
    expect(screen.getByText("Pending")).toBeTruthy()
  })

  it("shows progress for completed steps", () => {
    const { container } = render(<BuildStatusCard status="passed" steps={STEPS} />)
    const bar = container.querySelector('[role="progressbar"]')
    expect(bar?.getAttribute("aria-valuenow")).toBe("33")
  })

  it("calls onRetry from the failed state only", () => {
    const onRetry = vi.fn()
    const { rerender } = render(<BuildStatusCard status="running" steps={STEPS} onRetry={onRetry} />)
    expect(screen.queryByRole("button", { name: /Retry build/ })).toBeNull()

    rerender(<BuildStatusCard status="failed" steps={STEPS} onRetry={onRetry} />)
    fireEvent.click(screen.getByRole("button", { name: /Retry build/ }))
    expect(onRetry).toHaveBeenCalledTimes(1)
  })

  it("renders without steps", () => {
    render(<BuildStatusCard status="queued" />)
    expect(screen.getByText("Queued")).toBeTruthy()
    expect(screen.queryByRole("progressbar")).toBeNull()
  })

  it("grows the progress fill to its final width with a reduced-motion-safe transition", () => {
    const { container } = render(<BuildStatusCard status="running" steps={STEPS} />)
    const fill = container.querySelector('[data-slot="build-progress-fill"]') as HTMLElement
    expect(fill.dataset.ready).toBe("true")
    expect(fill.style.width).toBe("33%")
    expect(fill.className).toContain("transition-[width]")
    expect(fill.className).toContain("motion-reduce:transition-none")
  })

  it("staggers step entrances within the 300ms budget", () => {
    const many: BuildStep[] = Array.from({ length: 9 }, (_, index) => ({
      id: `s${index}`,
      label: `Step ${index}`,
      status: "passed" as const,
    }))
    const { container } = render(<BuildStatusCard status="passed" steps={many} />)
    const rows = Array.from(container.querySelectorAll("[data-build-step]")) as HTMLElement[]
    expect(rows[0]?.style.animationDelay).toBe("0ms")
    expect(rows[1]?.style.animationDelay).toBe("40ms")
    expect(rows.at(-1)?.style.animationDelay).toBe("280ms")
    for (const row of rows) expect(row.className).toContain("s02-reveal")
  })

  it("stages the retry action and keeps it a 44px touch target", () => {
    const { container } = render(<BuildStatusCard status="failed" steps={STEPS} onRetry={() => {}} />)
    expect(container.querySelector('[data-slot="build-retry"]')?.className).toContain("s02-reveal")
    const retry = screen.getByRole("button", { name: /Retry build/ })
    expect(retry.className).toContain("min-h-11")
  })
})
