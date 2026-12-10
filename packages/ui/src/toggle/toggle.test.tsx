import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Toggle } from "./toggle"
import { toggleVariants } from "./toggle.variants"
import Example from "./examples/toggle"

describe("toggle", () => {
  it("toggles aria-pressed on click", () => {
    render(<Toggle>Pin</Toggle>)
    const button = screen.getByRole("button", { name: "Pin" })
    expect(button.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(button)
    expect(button.getAttribute("aria-pressed")).toBe("true")
    fireEvent.click(button)
    expect(button.getAttribute("aria-pressed")).toBe("false")
  })

  it("carries eased press polish and a 44px touch target", () => {
    const classes = toggleVariants({})
    expect(classes).toContain("duration-150")
    expect(classes).toContain("ease-[var(--ease-snappy)]")
    expect(classes).toContain("active:scale-[0.98]")
    expect(classes).toContain("focus-visible:ring-[3px]")
    expect(classes).toContain("max-sm:min-h-11")
    expect(classes).toContain("motion-reduce:transition-none")
  })

  it("parks the living loop under reduced motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getByRole("button", { name: "Pin" })).toBeTruthy()
  })
})
