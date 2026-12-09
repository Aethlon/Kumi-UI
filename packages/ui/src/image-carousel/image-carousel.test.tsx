import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ImageCarousel } from "./image-carousel"
import Example from "./examples/image-carousel"

const IMAGES = [
  { src: "https://picsum.photos/seed/kumi-one/640/360", alt: "Slide one", caption: "One" },
  { src: "https://picsum.photos/seed/kumi-two/640/360", alt: "Slide two", caption: "Two" },
]

describe("image-carousel", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="image-carousel"]')).toBeTruthy()
    expect(screen.getByText("Opening frame — dawn pass")).toBeTruthy()
  })

  it("advances with the next arrow and dots", () => {
    render(<ImageCarousel images={IMAGES} />)
    expect(screen.getByText("1 / 2")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Next slide" }))
    expect(screen.getByText("2 / 2")).toBeTruthy()
    fireEvent.click(screen.getByRole("tab", { name: "Go to slide 1" }))
    expect(screen.getByText("1 / 2")).toBeTruthy()
  })

  it("responds to arrow keys on the region", () => {
    render(<ImageCarousel images={IMAGES} />)
    const region = screen.getByRole("region", { name: "Image carousel" })
    fireEvent.keyDown(region, { key: "ArrowRight" })
    expect(screen.getByText("2 / 2")).toBeTruthy()
    fireEvent.keyDown(region, { key: "ArrowLeft" })
    expect(screen.getByText("1 / 2")).toBeTruthy()
  })
})
