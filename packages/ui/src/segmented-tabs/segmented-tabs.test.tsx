import { act, fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import {
  SegmentedTabs,
  SegmentedTabsContent,
  SegmentedTabsList,
  SegmentedTabsTrigger,
} from "./segmented-tabs"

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
})
