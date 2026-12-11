import { act, fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SnippetBar } from "./snippet-bar"
import Example from "./examples/snippet-bar"

/* jsdom reports prefers-reduced-motion: reduce by default; this helper lets a
   test observe the motion-allowed exit state. */
function motionEnabled() {
  return vi.spyOn(window, "matchMedia").mockImplementation(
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
      }) as unknown as MediaQueryList,
  )
}

describe("SnippetBar", () => {
  it("renders title, preview and language badge", () => {
    const { container } = render(<SnippetBar title="Ease token" code="export const easeSnappy = [0.25, 1, 0.5, 1]" language="ts" />)
    expect(container.querySelector('[data-slot="snippet-bar"]')).toBeTruthy()
    expect(screen.getByText("Ease token")).toBeTruthy()
    expect(screen.getByText("export const easeSnappy = [0.25, 1, 0.5, 1]")).toBeTruthy()
    expect(screen.getByText("ts")).toBeTruthy()
  })

  it("inserts the full code", () => {
    const onInsert = vi.fn()
    render(<SnippetBar title="Ease token" code={"line one\nline two"} onInsert={onInsert} />)
    fireEvent.click(screen.getByRole("button", { name: "Insert" }))
    expect(onInsert).toHaveBeenCalledWith("line one\nline two")
  })

  it("flips copy to Copied", async () => {
    const onCopy = vi.fn()
    render(<SnippetBar title="Ease token" code="x = 1" onCopy={onCopy} />)
    fireEvent.click(screen.getByRole("button", { name: "Copy snippet" }))
    expect(await screen.findByRole("button", { name: "Copied" })).toBeTruthy()
    expect(onCopy).toHaveBeenCalledWith("x = 1")
  })

  it("dismisses itself and reports the dismissal", () => {
    const onDismiss = vi.fn()
    const { container } = render(<SnippetBar title="Ease token" code="x = 1" onDismiss={onDismiss} />)
    fireEvent.click(screen.getByRole("button", { name: "Dismiss Ease token" }))
    expect(onDismiss).toHaveBeenCalledOnce()
    expect(container.querySelector('[data-slot="snippet-bar"]')).toBeNull()
  })

  it("renders nothing when controlled-dismissed", () => {
    render(<SnippetBar title="Ease token" code="x = 1" dismissed />)
    expect(screen.queryByText("Ease token")).toBeNull()
  })

  it("plays a staged pop-out exit before unmounting when motion is allowed", () => {
    vi.useFakeTimers()
    const spy = motionEnabled()
    try {
      const onDismiss = vi.fn()
      const { container } = render(<SnippetBar title="Ease token" code="x = 1" onDismiss={onDismiss} />)
      fireEvent.click(screen.getByRole("button", { name: "Dismiss Ease token" }))
      expect(onDismiss).toHaveBeenCalledOnce()
      const bar = container.querySelector('[data-slot="snippet-bar"]')
      expect(bar?.getAttribute("data-state")).toBe("closed")
      expect(bar?.className).toContain("s02-pop-out")
      act(() => {
        vi.advanceTimersByTime(200)
      })
      expect(container.querySelector('[data-slot="snippet-bar"]')).toBeNull()
    } finally {
      spy.mockRestore()
      vi.useRealTimers()
    }
  })

  it("living example starts open and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByText("Ease token")).toBeTruthy()
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
