import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ImageCompare } from "./image-compare"
import Example from "./examples/image-compare"

const SRC = "https://picsum.photos/seed/kumi-compare/640/360"

describe("image-compare", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="image-compare"]')).toBeTruthy()
    expect(screen.getByText("Original")).toBeTruthy()
    expect(screen.getByText("Colour pass")).toBeTruthy()
  })

  it("shows the position readout and updates from preset buttons in the example", () => {
    render(<Example />)
    // The readout and the 50% preset button share the same label text.
    expect(screen.getAllByText("50%").length).toBeGreaterThanOrEqual(2)
    fireEvent.click(screen.getByRole("button", { name: "15%" }))
    expect(screen.getAllByText("15%").length).toBeGreaterThanOrEqual(2)
  })

  it("exposes the comparison position as a slider thumb", () => {
    const { container } = render(
      <ImageCompare
        before={{ src: SRC, alt: "Before plate", label: "Before" }}
        after={{ src: SRC, alt: "After plate", label: "After" }}
      />,
    )
    const thumb = container.querySelector('[data-slot="slider-thumb"]')
    expect(thumb).toBeTruthy()
    expect(container.querySelector('[data-slot="slider"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="slider-track"]')).toBeTruthy()
  })
})
