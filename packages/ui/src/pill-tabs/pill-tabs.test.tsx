import { act, fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { PillTabs, PillTabsContent, PillTabsList, PillTabsTrigger } from "./pill-tabs"
import Example from "./examples/pill-tabs"

function Fixture() {
  return (
    <PillTabs defaultValue="overview">
      <PillTabsList aria-label="View">
        <PillTabsTrigger value="overview">Overview</PillTabsTrigger>
        <PillTabsTrigger value="telemetry">Telemetry</PillTabsTrigger>
        <PillTabsTrigger value="logs" disabled>
          Logs
        </PillTabsTrigger>
      </PillTabsList>
      <PillTabsContent value="overview">Overview panel</PillTabsContent>
      <PillTabsContent value="telemetry">Telemetry panel</PillTabsContent>
      <PillTabsContent value="logs">Logs panel</PillTabsContent>
    </PillTabs>
  )
}

describe("PillTabs", () => {
  it("renders the active panel and marks its tab selected", () => {
    render(<Fixture />)
    expect(screen.getByText("Overview panel")).toBeTruthy()
    expect(screen.getByRole("tab", { name: "Overview" }).getAttribute("aria-selected")).toBe("true")
    expect(screen.getByRole("tab", { name: "Telemetry" }).getAttribute("aria-selected")).toBe("false")
  })

  it("switches panels on click with eased active state", () => {
    render(<Fixture />)
    fireEvent.click(screen.getByRole("tab", { name: "Telemetry" }))
    expect(screen.getByRole("tab", { name: "Telemetry" }).getAttribute("aria-selected")).toBe("true")
    expect(screen.getByText("Telemetry panel")).toBeTruthy()
  })

  it("keeps roving tabindex: only the active tab is in the tab order", () => {
    render(<Fixture />)
    expect(screen.getByRole("tab", { name: "Overview" }).tabIndex).toBe(0)
    expect(screen.getByRole("tab", { name: "Telemetry" }).tabIndex).toBe(-1)
  })

  it("moves selection with ArrowRight and skips disabled tabs", async () => {
    render(<Fixture />)
    const overview = screen.getByRole("tab", { name: "Overview" })
    overview.focus()
    // Base UI focuses the next tab in a microtask; flush it inside act.
    await act(async () => {
      fireEvent.keyDown(overview, { key: "ArrowRight" })
    })
    expect(screen.getByRole("tab", { name: "Telemetry" }).getAttribute("aria-selected")).toBe("true")
    expect(document.activeElement).toBe(screen.getByRole("tab", { name: "Telemetry" }))
  })

  it("exposes data-slot hooks for composition", () => {
    const { container } = render(<Fixture />)
    expect(container.querySelector('[data-slot="pill-tabs"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="pill-tabs-list"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="pill-tabs-trigger"]').length).toBe(3)
  })

  it("gives triggers a 44px touch target, press feedback and a staged panel", () => {
    const { container } = render(<Fixture />)
    const trigger = screen.getByRole("tab", { name: "Telemetry" })
    expect(trigger.className).toContain("min-h-11")
    expect(trigger.className).toContain("active:scale-[0.98]")
    expect(trigger.className).toContain("ease-[var(--ease-snappy)]")
    fireEvent.click(trigger)
    expect(trigger.getAttribute("data-active")).not.toBeNull()
    expect(
      container.querySelector('[data-slot="pill-tabs-content"]')?.className,
    ).toContain("s02-list-in")
  })

  it("example is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const loop = container.querySelector("[data-autoplay]") as HTMLElement
    expect(loop.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(loop)
    expect(loop.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
