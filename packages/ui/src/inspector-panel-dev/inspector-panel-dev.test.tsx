import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

function mockMotionAllowed() {
  vi.spyOn(window, "matchMedia").mockImplementation(
    (query: string) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(() => false),
      }) as MediaQueryList,
  )
}

import { InspectorPanelDev } from "./inspector-panel-dev"
import { inspectorPanelDevVariants } from "./inspector-panel-dev.variants"
import Example from "./examples/inspector-panel-dev"

const SECTIONS = [
  { id: "props", title: "Props", meta: "1", rows: [{ id: "a", label: "theme", value: '"dark"' }] },
  { id: "perf", title: "Performance", defaultOpen: false, rows: [{ id: "b", label: "fps", value: "60" }] },
]

describe("InspectorPanelDev", () => {
  it("collapses sections with a staged grid reveal and reports selection", () => {
    const onSelectSection = vi.fn()
    const { container } = render(
      <InspectorPanelDev sections={SECTIONS} onSelectSection={onSelectSection} selectedSectionId="props" />,
    )
    const btn = screen.getByRole("button", { name: /Props/ })
    expect(btn.getAttribute("aria-expanded")).toBe("true")
    expect(btn.className).toContain("min-h-11")
    expect(screen.getByText('"dark"')).toBeTruthy()
    const bodies = container.querySelectorAll('[data-slot="inspector-section-body"]')
    expect(bodies[0]?.className).toContain("[grid-template-rows:1fr]")
    expect(bodies[1]?.className).toContain("[grid-template-rows:0fr]")

    fireEvent.click(btn)
    expect(onSelectSection).toHaveBeenCalledWith("props")
    expect(btn.getAttribute("aria-expanded")).toBe("false")
    expect(bodies[0]?.className).toContain("[grid-template-rows:0fr]")
    expect(bodies[0]?.className).toContain("[visibility:hidden]")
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

  describe("living example", () => {
    afterEach(() => {
      vi.useRealTimers()
      vi.restoreAllMocks()
    })

    it("cycles the selected section every 2.6s", () => {
      mockMotionAllowed()
      vi.useFakeTimers()
      render(<Example />)
      expect(screen.getByText(/SELECTED SECTION: PROPS/)).toBeTruthy()
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getByText(/SELECTED SECTION: STATE/)).toBeTruthy()
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getByText(/SELECTED SECTION: PERF/)).toBeTruthy()
    })
  })
})
