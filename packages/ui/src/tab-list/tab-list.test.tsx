import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TabList } from "./tab-list"

const items = [
  { id: "overview", label: "Overview" },
  { id: "telemetry", label: "Telemetry" },
  { id: "archived", label: "Archived", disabled: true },
]

const panels = [
  { id: "overview", content: <p>Overview panel body</p> },
  { id: "telemetry", content: <p>Telemetry panel body</p> },
]

describe("TabList", () => {
  it("renders the default panel and switches panels on click", () => {
    render(<TabList items={items} panels={panels} defaultValue="overview" />)
    expect(screen.getByText("Overview panel body")).toBeTruthy()
    fireEvent.click(screen.getByRole("tab", { name: /telemetry/i }))
    expect(screen.getByText("Telemetry panel body")).toBeTruthy()
  })

  it("marks the active tab selected and calls onValueChange", () => {
    const onValueChange = vi.fn()
    render(
      <TabList items={items} panels={panels} value="overview" onValueChange={onValueChange} />,
    )
    expect(screen.getByRole("tab", { name: /overview/i })).toHaveAttribute(
      "aria-selected",
      "true",
    )
    fireEvent.click(screen.getByRole("tab", { name: /telemetry/i }))
    expect(onValueChange).toHaveBeenCalledWith("telemetry")
  })

  it("fades panels in on switch instead of swapping instantly", () => {
    const { container } = render(<TabList items={items} panels={panels} defaultValue="overview" />)
    const panel = container.querySelector('[data-slot="tabs-content"]')
    expect(panel?.className).toContain("s02-fade-in")
    fireEvent.click(screen.getByRole("tab", { name: /telemetry/i }))
    expect(screen.getByText("Telemetry panel body")).toBeTruthy()
  })

  it("renders disabled tabs as disabled", () => {
    render(<TabList items={items} panels={panels} defaultValue="overview" />)
    expect(screen.getByRole("tab", { name: /archived/i })).toHaveAttribute(
      "aria-disabled",
      "true",
    )
  })
})
