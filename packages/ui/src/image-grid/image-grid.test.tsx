import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ImageGrid } from "./image-grid"
import Example from "./examples/image-grid"

const IMAGES = [
  { id: "a", src: "https://picsum.photos/seed/kumi-a/320/320", alt: "Candidate A", caption: "A" },
  { id: "b", src: "https://picsum.photos/seed/kumi-b/320/320", alt: "Candidate B", caption: "B" },
]

describe("image-grid", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="image-grid"]')).toBeTruthy()
    expect(screen.getByRole("button", { name: /Dune ridge generated plate/ })).toBeTruthy()
  })

  it("toggles selection and updates the selected count", () => {
    render(<ImageGrid images={IMAGES} />)
    expect(screen.getByText("0 selected")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Candidate A" }))
    expect(screen.getByText("1 selected")).toBeTruthy()
    expect(
      screen.getByRole("button", { name: /Candidate A, selected/ }).getAttribute("aria-pressed"),
    ).toBe("true")
  })

  it("keeps a single selection when multiple is false", () => {
    render(<ImageGrid images={IMAGES} multiple={false} />)
    fireEvent.click(screen.getByRole("button", { name: "Candidate A" }))
    fireEvent.click(screen.getByRole("button", { name: "Candidate B" }))
    expect(screen.getByText("1 selected")).toBeTruthy()
    expect(
      screen.getByRole("button", { name: /Candidate B, selected/ }).getAttribute("aria-pressed"),
    ).toBe("true")
  })
})
