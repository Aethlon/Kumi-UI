import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Hint } from "./hint"
import { hintVariants } from "./hint.variants"
import Example from "./examples/hint"

/* jsdom's setup reports prefers-reduced-motion as matching; opt this file into
   "motion allowed" only for the autoplay assertion, then restore. */
function allowMotion() {
  const original = window.matchMedia
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  })
  return () =>
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      writable: true,
      value: original,
    })
}

afterEach(() => {
  vi.useRealTimers()
})

describe("Hint", () => {
  it("renders a boxless muted paragraph", () => {
    const { container } = render(<Hint>Keep it short</Hint>)
    const root = container.querySelector('[data-slot="hint"]')
    expect(root?.tagName).toBe("P")
    expect(root?.className).toContain("text-muted-foreground")
    expect(root?.className).not.toContain("border")
    expect(screen.getByText("Keep it short")).toBeTruthy()
    expect(container.querySelector('[data-slot="hint-icon"]')).toBeNull()
  })

  it("renders an icon slot when given", () => {
    const { container } = render(
      <Hint icon={<span data-testid="glyph">i</span>}>With glyph</Hint>,
    )
    const icon = container.querySelector('[data-slot="hint-icon"]')
    expect(icon).toBeTruthy()
    expect(icon?.className).toContain("motion-safe:[animation:s02-item-in_180ms_var(--ease-snappy)_both]")
    expect(screen.getByText("With glyph")).toBeTruthy()
  })

  it("exposes token-only variants as state", () => {
    expect(hintVariants({})).toContain("text-muted-foreground")
    expect(hintVariants({ size: "sm" })).toContain("text-xs")
    const { container } = render(<Hint variant="plain" size="sm">plain hint</Hint>)
    const root = container.querySelector('[data-slot="hint"]')
    expect(root?.getAttribute("data-variant")).toBe("plain")
    expect(root?.getAttribute("data-size")).toBe("sm")
  })
})

describe("HintExample", () => {
  it("stays static under prefers-reduced-motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
  })

  it("autoplays tone and icon, pauses on focus and hands over on typing", () => {
    const restore = allowMotion()
    vi.useFakeTimers()
    try {
      const { container } = render(<Example />)
      const stage = container.querySelector("[data-autoplay]") as HTMLElement
      const hint = () => container.querySelector('[data-slot="hint"]')
      expect(stage.getAttribute("data-autoplay")).toBe("on")
      expect(hint()?.getAttribute("data-variant")).toBe("default")

      act(() => vi.advanceTimersByTime(2600))
      expect(hint()?.getAttribute("data-variant")).toBe("plain")

      fireEvent.focus(screen.getByLabelText("Workspace name"))
      expect(stage.getAttribute("data-autoplay")).toBe("paused")
      act(() => vi.advanceTimersByTime(5200))
      expect(hint()?.getAttribute("data-variant")).toBe("plain")

      fireEvent.keyDown(screen.getByLabelText("Workspace name"), { key: "a" })
      expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
      act(() => vi.advanceTimersByTime(5200))
      expect(hint()?.getAttribute("data-variant")).toBe("plain")
    } finally {
      vi.useRealTimers()
      restore()
    }
  })
})
