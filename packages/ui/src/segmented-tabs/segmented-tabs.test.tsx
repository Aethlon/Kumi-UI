import { act, fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import {
  SegmentedTabs,
  SegmentedTabsContent,
  SegmentedTabsList,
  SegmentedTabsTrigger,
} from "./segmented-tabs"
import Example from "./examples/segmented-tabs"

function Fixture() {
  return (
    <SegmentedTabs defaultValue="day">
      <SegmentedTabsList aria-label="Time window">
        <SegmentedTabsTrigger value="day">Day</SegmentedTabsTrigger>
        <SegmentedTabsTrigger value="week">Week</SegmentedTabsTrigger>
        <SegmentedTabsTrigger value="month" disabled>
          Month
        </SegmentedTabsTrigger>
      </SegmentedTabsList>
      <SegmentedTabsContent value="day">Day panel</SegmentedTabsContent>
      <SegmentedTabsContent value="week">Week panel</SegmentedTabsContent>
      <SegmentedTabsContent value="month">Month panel</SegmentedTabsContent>
    </SegmentedTabs>
  )
}

describe("SegmentedTabs", () => {
  it("renders the active panel and selected tab", () => {
    render(<Fixture />)
    expect(screen.getByText("Day panel")).toBeTruthy()
    expect(screen.getByRole("tab", { name: "Day" }).getAttribute("aria-selected")).toBe("true")
  })

  it("switches on click", () => {
    render(<Fixture />)
    fireEvent.click(screen.getByRole("tab", { name: "Week" }))
    expect(screen.getByRole("tab", { name: "Week" }).getAttribute("aria-selected")).toBe("true")
    expect(screen.getByText("Week panel")).toBeTruthy()
  })

  it("uses roving tabindex across the track", () => {
    render(<Fixture />)
    expect(screen.getByRole("tab", { name: "Day" }).tabIndex).toBe(0)
    expect(screen.getByRole("tab", { name: "Week" }).tabIndex).toBe(-1)
    expect(screen.getByRole("tablist").getAttribute("aria-label")).toBe("Time window")
  })

  it("supports ArrowLeft/ArrowRight keyboard traversal", async () => {
    render(<Fixture />)
    const day = screen.getByRole("tab", { name: "Day" })
    day.focus()
    // Base UI focuses the next tab in a microtask; flush it inside act.
    await act(async () => {
      fireEvent.keyDown(day, { key: "ArrowRight" })
    })
    expect(screen.getByRole("tab", { name: "Week" }).getAttribute("aria-selected")).toBe("true")
    const week = screen.getByRole("tab", { name: "Week" })
    await act(async () => {
      fireEvent.keyDown(week, { key: "ArrowLeft" })
    })
    expect(screen.getByRole("tab", { name: "Day" }).getAttribute("aria-selected")).toBe("true")
  })

  it("exposes data-slot hooks", () => {
    const { container } = render(<Fixture />)
    expect(container.querySelector('[data-slot="segmented-tabs"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="segmented-tabs-list"]')).toBeTruthy()
  })

  it("gives triggers a 44px touch target, press feedback and a staged panel", () => {
    const { container } = render(<Fixture />)
    const trigger = screen.getByRole("tab", { name: "Week" })
    expect(trigger.className).toContain("min-h-11")
    expect(trigger.className).toContain("active:scale-[0.98]")
    fireEvent.click(trigger)
    expect(trigger.getAttribute("data-active")).not.toBeNull()
    expect(
      container.querySelector('[data-slot="segmented-tabs-content"]')?.className,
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
