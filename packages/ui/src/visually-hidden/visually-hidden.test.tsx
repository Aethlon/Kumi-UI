import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { useState } from "react"
import { afterEach, describe, expect, it } from "vitest"

import { VisuallyHidden } from "./visually-hidden"
import { visuallyHiddenVariants } from "./visually-hidden.variants"
import Example from "./examples/visually-hidden"

afterEach(cleanup)

describe("VisuallyHidden", () => {
  it("hides content visually while keeping it in the accessibility tree", () => {
    render(
      <p>
        Results <VisuallyHidden>updated 12 seconds ago</VisuallyHidden> ready
      </p>,
    )
    const hidden = screen.getByText("updated 12 seconds ago")
    expect(hidden.getAttribute("data-slot")).toBe("visually-hidden")
    expect(hidden.className).toContain("[clip-path:inset(50%)]")
    expect(hidden.className).toContain("h-px")
    expect(hidden.className).toContain("w-px")
  })

  it("renders the requested element", () => {
    render(<VisuallyHidden as="div">Extra context</VisuallyHidden>)
    expect(screen.getByText("Extra context").tagName).toBe("DIV")
  })

  it("focusable variant reveals on focus", () => {
    const classes = visuallyHiddenVariants({ variant: "focusable" })
    expect(classes).toContain("focus:[clip-path:none]")
    expect(classes).toContain("focus-visible:ring-3")
    expect(classes).toContain("focus:bg-background")
    expect(classes).toContain("focus:border-border")
    expect(classes).toContain("focus:min-h-11")
    expect(classes).toContain("animation:s02-pop-in")
  })

  it("parks the living loop under reduced motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getByRole("button", { name: "Refresh data" })).toBeTruthy()
  })

  it("interactive: a toggle updates hidden text read by assistive tech", () => {
    function Demo() {
      const [count, setCount] = useState(0)
      return (
        <>
          <button type="button" onClick={() => setCount((value) => value + 1)}>
            Refresh
          </button>
          <VisuallyHidden>Last refreshed, attempt {count}</VisuallyHidden>
        </>
      )
    }
    render(<Demo />)
    expect(screen.getByText(/attempt 0/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Refresh" }))
    expect(screen.getByText(/attempt 1/)).toBeTruthy()
  })
})
