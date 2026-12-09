import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { BeforeAfterSlider } from "./before-after-slider"
import Example from "./examples/before-after-slider"

const SRC = "https://picsum.photos/seed/kumi-before-after/640/360"

describe("before-after-slider", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="before-after-slider"]')).toBeTruthy()
    expect(screen.getByText("50%")).toBeTruthy()
  })

  it("moves to the after state from the example preset", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "AFTER 100%" }))
    expect(screen.getByText("100%")).toBeTruthy()
  })

  it("clamps an out-of-range controlled value", () => {
    render(
      <BeforeAfterSlider
        before={{ src: SRC, alt: "Before plate" }}
        after={{ src: SRC, alt: "After plate" }}
        value={140}
      />,
    )
    expect(screen.getByText("100%")).toBeTruthy()
  })
})
