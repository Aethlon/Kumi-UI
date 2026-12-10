import { act, fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import {
  ScrollTabs,
  ScrollTabsContent,
  ScrollTabsList,
  ScrollTabsTrigger,
} from "./scroll-tabs"

const TABS = ["Overview", "Runs", "Logs", "Alerts", "Deployments", "Settings"] as const

function Fixture() {
  return (
    <ScrollTabs defaultValue="overview">
      <ScrollTabsList aria-label="Console section">
        {TABS.map((label) => (
          <ScrollTabsTrigger key={label} value={label.toLowerCase()}>
            {label}
          </ScrollTabsTrigger>
        ))}
      </ScrollTabsList>
      {TABS.map((label) => (
        <ScrollTabsContent key={label} value={label.toLowerCase()}>
          {label} panel
        </ScrollTabsContent>
      ))}
    </ScrollTabs>
  )
}

describe("ScrollTabs", () => {
  it("renders the active panel and selected tab", () => {
    render(<Fixture />)
    expect(screen.getByText("Overview panel")).toBeTruthy()
    expect(screen.getByRole("tab", { name: "Overview" }).getAttribute("aria-selected")).toBe(
      "true",
    )
  })

  it("switches on click, including tabs past the fold", () => {
    render(<Fixture />)
    fireEvent.click(screen.getByRole("tab", { name: "Deployments" }))
    expect(screen.getByRole("tab", { name: "Deployments" }).getAttribute("aria-selected")).toBe(
      "true",
    )
    expect(screen.getByText("Deployments panel")).toBeTruthy()
  })

  it("scrolls inside its own viewport with edge fades, never the page", () => {
    const { container } = render(<Fixture />)
    const list = screen.getByRole("tablist")
    expect(list.className).toContain("overflow-x-auto")
    expect(list.className).toContain("max-w-full")
    expect(list.className).toContain("mask-image")
    expect(container.querySelector('[data-slot="scroll-tabs-viewport"]')).toBeTruthy()
    expect(screen.getByRole("tab", { name: "Overview" }).tabIndex).toBe(0)
  })

  it("moves selection with ArrowRight keyboard traversal", async () => {
    render(<Fixture />)
    const overview = screen.getByRole("tab", { name: "Overview" })
    overview.focus()
    // Base UI focuses the next tab in a microtask; flush it inside act.
    await act(async () => {
      fireEvent.keyDown(overview, { key: "ArrowRight" })
    })
    expect(screen.getByRole("tab", { name: "Runs" }).getAttribute("aria-selected")).toBe("true")
  })

  it("exposes data-slot hooks", () => {
    const { container } = render(<Fixture />)
    expect(container.querySelector('[data-slot="scroll-tabs"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="scroll-tabs-trigger"]').length).toBe(
      TABS.length,
    )
  })
})
