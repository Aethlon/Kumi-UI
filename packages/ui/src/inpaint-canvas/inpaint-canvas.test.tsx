import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { InpaintCanvas } from "./inpaint-canvas"
import Example from "./examples/inpaint-canvas"

function paint(container: HTMLElement, fromX = 20, fromY = 30, toX = 180, toY = 120) {
  const surface = container.querySelector('[data-slot="inpaint-canvas-surface"]')
  if (!surface) throw new Error("surface missing")
  fireEvent.pointerDown(surface, { clientX: fromX, clientY: fromY, pointerId: 1 })
  fireEvent.pointerMove(surface, { clientX: toX, clientY: toY, pointerId: 1 })
  fireEvent.pointerUp(surface, { clientX: toX, clientY: toY, pointerId: 1 })
  return surface
}

describe("InpaintCanvas", () => {
  it("renders the example with an empty mask", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="inpaint-canvas-surface"]')).toBeTruthy()
    expect(screen.getByText("0 STROKES")).toBeTruthy()
  })

  it("paints a stroke, shows the brush and applies the mask", () => {
    const onApply = vi.fn()
    const { container } = render(<InpaintCanvas title="Sky" onApply={onApply} />)
    paint(container)
    expect(screen.getByText("1 STROKE")).toBeTruthy()
    expect(container.querySelector('[data-slot="inpaint-canvas-brush"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="inpaint-canvas-mask"]')).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: /apply mask/i }))
    expect(onApply).toHaveBeenCalledTimes(1)
    expect(screen.getByText("MASK READY")).toBeTruthy()
  })

  it("paints a continuous stroke with arrow keys on the focused surface", () => {
    const { container } = render(<InpaintCanvas title="Sky" />)
    const surface = container.querySelector(
      '[data-slot="inpaint-canvas-surface"]',
    ) as HTMLElement
    fireEvent.keyDown(surface, { key: "ArrowRight" })
    fireEvent.keyDown(surface, { key: "ArrowDown" })
    fireEvent.keyDown(surface, { key: "ArrowRight" })
    expect(screen.getByText("1 STROKE")).toBeTruthy()
    const mask = container.querySelector('[data-slot="inpaint-canvas-mask"]')
    expect(mask?.querySelectorAll("polyline").length).toBe(1)
  })

  it("gives Clear and Apply 44px targets", () => {
    render(<InpaintCanvas title="Sky" />)
    expect(screen.getByRole("button", { name: /clear/i }).className).toContain("min-h-11")
    expect(screen.getByRole("button", { name: /apply mask/i }).className).toContain("min-h-11")
  })

  it("clears painted strokes", () => {
    const { container } = render(<InpaintCanvas title="Sky" />)
    paint(container)
    fireEvent.click(screen.getByRole("button", { name: /clear/i }))
    expect(screen.getByText("0 STROKES")).toBeTruthy()
  })

  it("erases a stroke when the eraser is dragged over it", () => {
    const { container, rerender } = render(<InpaintCanvas title="Sky" />)
    paint(container)
    expect(screen.getByText("1 STROKE")).toBeTruthy()
    rerender(<InpaintCanvas title="Sky" eraser />)
    paint(container)
    expect(screen.getByText("0 STROKES")).toBeTruthy()
  })
})
