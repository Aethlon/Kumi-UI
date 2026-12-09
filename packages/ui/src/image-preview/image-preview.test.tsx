import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ImagePreview } from "./image-preview"
import Example from "./examples/image-preview"

describe("image-preview", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="image-preview"]')).toBeTruthy()
    expect(screen.getByText("Ridge line at first light")).toBeTruthy()
  })

  it("navigates with the next button and updates the counter", () => {
    render(
      <ImagePreview
        images={[
          { src: "https://picsum.photos/seed/kumi-a/320/200", alt: "First plate", caption: "First" },
          { src: "https://picsum.photos/seed/kumi-b/320/200", alt: "Second plate", caption: "Second" },
        ]}
      />,
    )
    expect(screen.getByText("1 / 2")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Next image" }))
    expect(screen.getByText("Second")).toBeTruthy()
    expect(screen.getByText("2 / 2")).toBeTruthy()
  })

  it("toggles zoom with the zoom button", () => {
    render(
      <ImagePreview
        images={[
          { src: "https://picsum.photos/seed/kumi-a/320/200", alt: "First plate", caption: "First" },
        ]}
      />,
    )
    const zoom = screen.getByRole("button", { name: "Zoom in" })
    expect(zoom.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(zoom)
    expect(screen.getByRole("button", { name: "Zoom out" }).getAttribute("aria-pressed")).toBe(
      "true",
    )
  })
})
