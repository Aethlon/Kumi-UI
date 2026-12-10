import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { InlineGroup } from "./inline-group"
import { inlineGroupVariants } from "./inline-group.variants"
import Example from "./examples/inline-group"

describe("InlineGroup", () => {
  it("joins items with aria-hidden dot separators", () => {
    const { container } = render(
      <InlineGroup separator="dot" label="Facts">
        <span>One</span>
        <span>Two</span>
        <span>Three</span>
      </InlineGroup>,
    )
    expect(container.querySelector('[data-slot="inline-group"]')?.getAttribute("aria-label")).toBe("Facts")
    expect(container.querySelectorAll('[data-slot="inline-group-item"]')).toHaveLength(3)
    const separators = container.querySelectorAll('[data-slot="inline-group-separator"]')
    expect(separators).toHaveLength(2)
    expect(separators[0]?.getAttribute("aria-hidden")).not.toBeNull()
    expect(screen.getByText("Two")).toBeTruthy()
  })

  it("renders a hairline pipe separator and no separator for none", () => {
    const piped = render(
      <InlineGroup separator="pipe">
        <span>A</span>
        <span>B</span>
      </InlineGroup>,
    )
    expect(piped.container.querySelector('[data-slot="inline-group-separator"]')?.className).toContain("bg-border/60")

    const none = render(
      <InlineGroup separator="none">
        <span>C</span>
        <span>D</span>
      </InlineGroup>,
    )
    expect(none.container.querySelectorAll('[data-slot="inline-group-separator"]')).toHaveLength(0)
  })

  it("renders nothing without children", () => {
    const { container } = render(<InlineGroup />)
    expect(container.querySelector('[data-slot="inline-group"]')).toBeNull()
  })

  it("exposes token-only variants", () => {
    expect(inlineGroupVariants({})).toContain("flex-wrap")
    expect(inlineGroupVariants({ align: "end" })).toContain("justify-end")
  })
})

describe("InlineGroupExample", () => {
  it("stays static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getByText("Separator dot - align start")).toBeTruthy()

    fireEvent.pointerDown(container.querySelector("[data-autoplay]") as HTMLElement)
    expect(container.querySelector('[data-autoplay="handed-over"]')).toBeTruthy()
  })
})
