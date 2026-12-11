import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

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

  it("shows the position readout in the example with no in-stage preset buttons", () => {
    render(<Example />)
    expect(screen.getAllByText("50%").length).toBeGreaterThanOrEqual(1)
    expect(screen.queryByRole("button", { name: "15%" })).toBeNull()
    expect(screen.getByText(/COMPARE 50%/)).toBeTruthy()
  })

  it("moves the divider when dragging the stage and reports the position", () => {
    const onPositionChange = vi.fn()
    const { container } = render(
      <ImageCompare
        before={{ src: SRC, alt: "Before plate" }}
        after={{ src: SRC, alt: "After plate" }}
        onPositionChange={onPositionChange}
      />,
    )
    const stage = container.querySelector('[data-slot="image-compare-stage"]') as HTMLElement
    expect(stage?.getAttribute("data-position")).toBe("50")
    vi.spyOn(stage, "getBoundingClientRect").mockReturnValue({
      width: 200,
      height: 100,
      left: 0,
      top: 0,
      right: 200,
      bottom: 100,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    } as DOMRect)
    fireEvent.pointerDown(stage, { clientX: 150, pointerId: 7 })
    expect(stage?.getAttribute("data-position")).toBe("75")
    expect(stage?.getAttribute("data-dragging")).toBe("true")
    expect(onPositionChange).toHaveBeenCalledWith(75)
    fireEvent.pointerMove(stage, { clientX: 100, pointerId: 7 })
    expect(stage?.getAttribute("data-position")).toBe("50")
    fireEvent.pointerUp(stage, { clientX: 100, pointerId: 7 })
    expect(stage?.getAttribute("data-dragging")).toBeNull()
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
