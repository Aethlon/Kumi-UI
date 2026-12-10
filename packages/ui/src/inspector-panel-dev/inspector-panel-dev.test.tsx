import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { InspectorPanelDev } from "./inspector-panel-dev"
import { inspectorPanelDevVariants } from "./inspector-panel-dev.variants"
import Example from "./examples/inspector-panel-dev"

const SECTIONS = [
  { id: "props", title: "Props", meta: "1", rows: [{ id: "a", label: "theme", value: '"dark"' }] },
  { id: "perf", title: "Performance", defaultOpen: false, rows: [{ id: "b", label: "fps", value: "60" }] },
]

describe("InspectorPanelDev", () => {
  it("collapses sections and reports selection", () => {
    const onSelectSection = vi.fn()
    render(<InspectorPanelDev sections={SECTIONS} onSelectSection={onSelectSection} selectedSectionId="props" />)
    const btn = screen.getByRole("button", { name: /Props/ })
    expect(btn.getAttribute("aria-expanded")).toBe("true")
    expect(screen.getByText('"dark"')).toBeTruthy()
    fireEvent.click(btn)
    expect(onSelectSection).toHaveBeenCalledWith("props")
    expect(btn.getAttribute("aria-expanded")).toBe("false")
    expect(screen.queryByText('"dark"')).toBeNull()
  })

  it("shows empty label and close action", () => {
    const onClose = vi.fn()
    render(<InspectorPanelDev onClose={onClose} />)
    expect(screen.getByText("Nothing selected.")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Close inspector" }))
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it("example selects sections interactively", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /State/ }))
    expect(screen.getByText(/SELECTED SECTION: STATE/)).toBeTruthy()
    expect(inspectorPanelDevVariants({ variant: "panel" })).toContain("bg-popover")
  })
})
