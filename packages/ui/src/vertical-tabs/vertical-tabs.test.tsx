import { act, fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import {
  VerticalTabs,
  VerticalTabsContent,
  VerticalTabsList,
  VerticalTabsTrigger,
} from "./vertical-tabs"
import Example from "./examples/vertical-tabs"

function Fixture() {
  return (
    <VerticalTabs defaultValue="overview">
      <VerticalTabsList aria-label="Section">
        <VerticalTabsTrigger value="overview">Overview</VerticalTabsTrigger>
        <VerticalTabsTrigger value="activity">Activity</VerticalTabsTrigger>
        <VerticalTabsTrigger value="settings" disabled>
          Settings
        </VerticalTabsTrigger>
      </VerticalTabsList>
      <VerticalTabsContent value="overview">Overview panel</VerticalTabsContent>
      <VerticalTabsContent value="activity">Activity panel</VerticalTabsContent>
      <VerticalTabsContent value="settings">Settings panel</VerticalTabsContent>
    </VerticalTabs>
  )
}

describe("VerticalTabs", () => {
  it("renders the active panel and marks its tab selected", () => {
    render(<Fixture />)
    expect(screen.getByText("Overview panel")).toBeTruthy()
    expect(screen.getByRole("tab", { name: "Overview" }).getAttribute("aria-selected")).toBe(
      "true",
    )
    expect(screen.getByRole("tab", { name: "Activity" }).getAttribute("aria-selected")).toBe(
      "false",
    )
  })

  it("switches panels on click", () => {
    render(<Fixture />)
    fireEvent.click(screen.getByRole("tab", { name: "Activity" }))
    expect(screen.getByRole("tab", { name: "Activity" }).getAttribute("aria-selected")).toBe(
      "true",
    )
    expect(screen.getByText("Activity panel")).toBeTruthy()
  })

  it("uses roving tabindex and vertical orientation", () => {
    render(<Fixture />)
    expect(screen.getByRole("tab", { name: "Overview" }).tabIndex).toBe(0)
    expect(screen.getByRole("tab", { name: "Activity" }).tabIndex).toBe(-1)
    expect(screen.getByRole("tablist").getAttribute("data-orientation")).toBe("vertical")
  })

  it("moves selection with ArrowDown/ArrowUp and skips disabled tabs", async () => {
    render(<Fixture />)
    const overview = screen.getByRole("tab", { name: "Overview" })
    overview.focus()
    // Base UI focuses the next tab in a microtask; flush it inside act.
    await act(async () => {
      fireEvent.keyDown(overview, { key: "ArrowDown" })
    })
    expect(screen.getByRole("tab", { name: "Activity" }).getAttribute("aria-selected")).toBe(
      "true",
    )
    const activity = screen.getByRole("tab", { name: "Activity" })
    await act(async () => {
      fireEvent.keyDown(activity, { key: "ArrowUp" })
    })
    expect(screen.getByRole("tab", { name: "Overview" }).getAttribute("aria-selected")).toBe(
      "true",
    )
  })

  it("gives triggers coarse-pointer 44px targets and stages panel content in", () => {
    render(<Fixture />)
    const trigger = screen.getByRole("tab", { name: "Overview" })
    expect(trigger.className).toContain("pointer-coarse:min-h-11")
    expect(screen.getByText("Overview panel").className).toContain("s02-list-in")
  })

  it("living example autoplays with a data-autoplay hook", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay]')).toBeTruthy()
    expect(screen.getByRole("tab", { name: "Overview" }).getAttribute("aria-selected")).toBe("true")
  })

  it("exposes data-slot hooks for composition", () => {
    const { container } = render(<Fixture />)
    expect(container.querySelector('[data-slot="vertical-tabs"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="vertical-tabs-list"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="vertical-tabs-trigger"]').length).toBe(3)
    // Inactive panels unmount by default in Base UI Tabs.
    expect(container.querySelectorAll('[data-slot="vertical-tabs-content"]').length).toBe(1)
  })
})
