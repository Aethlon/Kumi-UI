import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { BadgeRow } from "./badge-row"
import { badgeRowVariants } from "./badge-row.variants"
import Example from "./examples/badge-row"

describe("BadgeRow", () => {
  it("renders items through Badge and folds overflow into +N", () => {
    const { container } = render(
      <BadgeRow
        max={2}
        items={[
          { label: "stable", variant: "default" },
          { label: "core" },
          { label: "telemetry" },
          { label: "a11y" },
        ]}
      />,
    )
    expect(container.querySelectorAll('[data-slot="badge-row-item"]')).toHaveLength(2)
    expect(screen.getByText("stable")).toBeTruthy()
    expect(screen.queryByText("telemetry")).toBeNull()
    const overflow = container.querySelector('[data-slot="badge-row-overflow"]')
    expect(overflow?.textContent).toContain("+2")
    expect(overflow?.getAttribute("aria-label")).toBe("2 more")
  })

  it("shows every item when max is omitted", () => {
    const { container } = render(
      <BadgeRow items={[{ label: "one" }, { label: "two" }]} />,
    )
    expect(container.querySelectorAll('[data-slot="badge-row-item"]')).toHaveLength(2)
    expect(container.querySelector('[data-slot="badge-row-overflow"]')).toBeNull()
  })

  it("renders nothing for empty items", () => {
    const { container } = render(<BadgeRow items={[]} />)
    expect(container.querySelector('[data-slot="badge-row"]')).toBeNull()
  })

  it("exposes token-only variants", () => {
    expect(badgeRowVariants({})).toContain("flex-wrap")
    expect(badgeRowVariants({ gap: "sm" })).toContain("gap-1")
  })
})

describe("BadgeRow micro-interactions", () => {
  it("animates the overflow count with a keyed pop when the count changes", () => {
    const items = [
      { label: "one" },
      { label: "two" },
      { label: "three" },
      { label: "four" },
    ]
    const { container, rerender } = render(<BadgeRow items={items} max={3} />)
    const count = () => container.querySelector('[data-slot="badge-row-count"]')
    expect(count()?.textContent).toBe("+1")
    expect(count()?.className).toContain("s02-reveal")
    expect((count() as HTMLElement).style.animationDuration).toBe("250ms")

    rerender(<BadgeRow items={items} max={2} />)
    expect(count()?.textContent).toBe("+2")
    expect(
      container.querySelector('[data-slot="badge-row-overflow"]')?.getAttribute("data-count"),
    ).toBe("2")

    rerender(<BadgeRow items={items} max={4} />)
    expect(container.querySelector('[data-slot="badge-row-overflow"]')).toBeNull()
  })

  it("reveals badges in on mount without spring easing", () => {
    const { container } = render(<BadgeRow items={[{ label: "one" }]} />)
    const item = container.querySelector('[data-slot="badge-row-item"]') as HTMLElement
    expect(item.className).toContain("s02-reveal")
    expect(item.className).not.toContain("s02-pop-in")
    expect(item.style.animationDuration).toBe("200ms")
  })
})

/* jsdom reports prefers-reduced-motion: reduce by default; this helper lets a
   test observe the motion-allowed states without touching wall-clock timers. */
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

describe("BadgeRow living example", () => {
  it("stays static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")

    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("pauses on hover when motion is allowed", () => {
    const spy = motionEnabled()
    const { container } = render(<Example />)
    spy.mockRestore()

    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("on")

    fireEvent.pointerEnter(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("paused")
  })
})

describe("BadgeRowExample", () => {
  it("adds tags into the overflow chip and changes max", () => {
    render(<Example />)
    expect(screen.getByText(/1 folded/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Add tag" }))
    expect(screen.getByText(/5 tags/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Max 5" }))
    expect(screen.getByText(/0 folded/)).toBeTruthy()
  })
})
