import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { WatchdogPanel } from "./watchdog-panel"
import type { WatchdogCheck } from "./watchdog-panel.types"
import { WatchdogPanelExample } from "./examples/watchdog-panel"

const CHECKS: WatchdogCheck[] = [
  { id: "api", label: "API health", status: "healthy", lastRun: "08:42", interval: "every 30s" },
  { id: "db", label: "Database", status: "degraded", lastRun: "08:41", interval: "every 1m", detail: "Replica lag 41s" },
  { id: "queue", label: "Job queue", status: "down", lastRun: "08:40" },
]

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe("WatchdogPanel", () => {
  it("renders checks with last-run times and a counts summary", () => {
    const { container } = render(<WatchdogPanel checks={CHECKS} />)
    expect(container.querySelector('[data-slot="watchdog-panel"]')).toBeTruthy()
    expect(screen.getByText("API health")).toBeTruthy()
    expect(screen.getByText("Database")).toBeTruthy()
    expect(screen.getByText("08:42")).toBeTruthy()
    expect(screen.getByText("every 30s")).toBeTruthy()
    expect(screen.getByText("Replica lag 41s")).toBeTruthy()
    expect(screen.getByText("1 HEALTHY · 1 DEGRADED · 1 DOWN")).toBeTruthy()
    expect(screen.getByText("Healthy")).toBeTruthy()
    expect(screen.getByText("Degraded")).toBeTruthy()
    expect(screen.getByText("Down")).toBeTruthy()
  })

  it("calls onCheckNow with the check id", () => {
    const onCheckNow = vi.fn()
    render(<WatchdogPanel checks={CHECKS} onCheckNow={onCheckNow} />)
    fireEvent.click(screen.getByRole("button", { name: "Check now: Database" }))
    expect(onCheckNow).toHaveBeenCalledWith("db")
  })

  it("shows an empty state without checks", () => {
    render(<WatchdogPanel checks={[]} />)
    expect(screen.getByText("No watchdog checks configured.")).toBeTruthy()
  })

  it("shows ALL HEALTHY when every check passes", () => {
    render(
      <WatchdogPanel
        checks={[{ id: "api", label: "API health", status: "healthy", lastRun: "08:42" }]}
      />,
    )
    expect(screen.getByText("ALL HEALTHY")).toBeTruthy()
  })

  it("disables per-row actions when asked", () => {
    render(<WatchdogPanel checks={CHECKS} onCheckNow={() => {}} disabled />)
    expect(screen.getByRole("button", { name: "Check now: Database" })).toHaveProperty("disabled", true)
  })

  it("re-runs a check from the example and tweens the status change", () => {
    const { container } = render(<WatchdogPanelExample />)
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    expect(container.querySelector('[data-watchdog-check="db"]')?.getAttribute("data-status")).toBe("degraded")

    fireEvent.click(screen.getByRole("button", { name: "Check now: Database" }))

    expect(container.querySelector('[data-watchdog-check="db"]')?.getAttribute("data-status")).toBe("healthy")
    expect(screen.getByText("ALL CHECKS HEALTHY AFTER RE-RUN")).toBeTruthy()
    expect(container.querySelector('[data-watchdog-check="db"] [class*="s02-item-in"]')).toBeTruthy()
  })
})
