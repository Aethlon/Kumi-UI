import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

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
    expect(count()?.className).toContain("s02-pop-in")
    expect((count() as HTMLElement).style.animationDuration).toBe("250ms")

    rerender(<BadgeRow items={items} max={2} />)
    expect(count()?.textContent).toBe("+2")
    expect(
      container.querySelector('[data-slot="badge-row-overflow"]')?.getAttribute("data-count"),
    ).toBe("2")

    rerender(<BadgeRow items={items} max={4} />)
    expect(container.querySelector('[data-slot="badge-row-overflow"]')).toBeNull()
  })

  it("pops badges in on mount", () => {
    const { container } = render(<BadgeRow items={[{ label: "one" }]} />)
    const item = container.querySelector('[data-slot="badge-row-item"]') as HTMLElement
    expect(item.className).toContain("s02-pop-in")
    expect(item.style.animationDuration).toBe("200ms")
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
