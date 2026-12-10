import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { IconStack } from "./icon-stack"
import { iconStackItemVariants } from "./icon-stack.variants"
import Example from "./examples/icon-stack"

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
    expect(container.querySelectorAll('[data-slot="icon-stack-item"]')).toHaveLength(2)
    expect(screen.getByRole("img", { name: "Checks passed" })).toBeTruthy()
    const overflow = container.querySelector('[data-slot="icon-stack-overflow"]')
    expect(overflow?.textContent).toContain("+1")
    expect(overflow?.className).toContain("font-dotmatrix")
  })

  it("renders nothing for empty items", () => {
    const { container } = render(<IconStack items={[]} />)
    expect(container.querySelector('[data-slot="icon-stack"]')).toBeNull()
  })

  it("exposes token-only chip variants with focus ring and reduced motion", () => {
    const chip = iconStackItemVariants({ tone: "emerald" })
    expect(chip).toContain("rounded-full")
    expect(chip).toContain("border-border/35")
    expect(chip).toContain("focus-visible:ring-ring/50")
    expect(chip).toContain("motion-reduce:transition-none")
    expect(iconStackItemVariants({ size: "lg" })).toContain("size-10")
  })
})

describe("IconStackExample", () => {
  it("changes visible chips and size", () => {
    render(<Example />)
    expect(screen.getByText(/5 signals/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Show 5" }))
    fireEvent.click(screen.getByRole("button", { name: "lg" }))
    expect(screen.getByText(/size lg/)).toBeTruthy()
    expect(screen.getByRole("img", { name: "Starred" })).toBeTruthy()
  })
})
