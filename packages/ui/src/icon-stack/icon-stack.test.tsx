import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { IconStack } from "./icon-stack"
import { iconStackItemVariants } from "./icon-stack.variants"
import Example from "./examples/icon-stack"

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

function glyph(label: string) {
  return <span>{label}</span>
}

describe("IconStack", () => {
  it("renders labelled chips with tone and folds overflow", () => {
    const { container } = render(
      <IconStack
        max={2}
        label="Signals"
        items={[
          { label: "Checks passed", tone: "emerald", icon: glyph("C") },
          { label: "Branch main", tone: "sky", icon: glyph("B") },
          { label: "Starred", tone: "violet", icon: glyph("S") },
        ]}
      />,
    )
    const chips = container.querySelectorAll('[data-slot="icon-stack-item"]')
    expect(chips).toHaveLength(2)
    expect(chips[0]?.getAttribute("data-tone")).toBe("emerald")
    expect(screen.getByRole("img", { name: "Checks passed" })).toBeTruthy()
    const overflow = container.querySelector('[data-slot="icon-stack-overflow"]')
    expect(overflow?.textContent).toContain("+1")
    expect(overflow?.className).toContain("font-dotmatrix")
  })

  it("renders nothing for empty items", () => {
    const { container } = render(<IconStack items={[]} />)
    expect(container.querySelector('[data-slot="icon-stack"]')).toBeNull()
  })

  it("exposes token-only chip variants with press, focus and reduced motion", () => {
    const chip = iconStackItemVariants({ tone: "emerald" })
    expect(chip).toContain("rounded-full")
    expect(chip).toContain("border-border/35")
    expect(chip).toContain("focus-visible:ring-ring/50")
    expect(chip).toContain("active:scale-95")
    expect(chip).toContain("motion-reduce:transition-none")
    expect(iconStackItemVariants({ size: "lg" })).toContain("size-10")
  })

  it("stages chip entrances with a capped stagger", () => {
    const { container } = render(
      <IconStack
        label="Signals"
        items={[
          { label: "One", icon: glyph("1") },
          { label: "Two", icon: glyph("2") },
        ]}
      />,
    )
    const chips = container.querySelectorAll('[data-slot="icon-stack-item"]')
    expect(chips[0]?.className).toContain("motion-safe:[animation:s02-item-in_200ms_var(--ease-snappy)_both]")
    expect((chips[0] as HTMLElement).style.animationDelay).toBe("0ms")
    expect((chips[1] as HTMLElement).style.animationDelay).toBe("40ms")
  })
})

describe("IconStackExample", () => {
  it("stays static under prefers-reduced-motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="icon-stack-item"]')).toHaveLength(3)
  })

  it("autoplays the visible count and hands over on interaction", () => {
    const restore = allowMotion()
    vi.useFakeTimers()
    try {
      const { container } = render(<Example />)
      const stage = container.querySelector("[data-autoplay]") as HTMLElement
      expect(stage.getAttribute("data-autoplay")).toBe("on")
      expect(container.querySelectorAll('[data-slot="icon-stack-item"]')).toHaveLength(3)

      act(() => vi.advanceTimersByTime(2600))
      expect(container.querySelectorAll('[data-slot="icon-stack-item"]')).toHaveLength(5)
      expect(container.querySelector('[data-slot="icon-stack-overflow"]')).toBeNull()

      fireEvent.pointerDown(stage)
      expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
      act(() => vi.advanceTimersByTime(5200))
      expect(container.querySelectorAll('[data-slot="icon-stack-item"]')).toHaveLength(5)
    } finally {
      vi.useRealTimers()
      restore()
    }
  })
})
