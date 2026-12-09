import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CanvasFrame } from "./canvas-frame"
import CanvasFrameDemo from "./examples/canvas-frame"

describe("CanvasFrame", () => {
  it("renders children, the top-left label and the size readout", () => {
    render(<CanvasFrame title="Frame 02">Scene content</CanvasFrame>)
    expect(screen.getByText("Scene content")).toBeTruthy()
    expect(screen.getByText("Frame 02")).toBeTruthy()
    expect(screen.getByText("1920 × 1080")).toBeTruthy()
    expect(screen.getByText("100%")).toBeTruthy()
  })

  it("shows guides by default and hides them when the Guides switch is off", () => {
    const { container } = render(<CanvasFrame>Content</CanvasFrame>)
    expect(container.querySelector('[data-slot="canvas-frame-guides"]')).toBeTruthy()
    fireEvent.click(screen.getByRole("switch", { name: /guides/i }))
    expect(container.querySelector('[data-slot="canvas-frame-guides"]')).toBeNull()
    fireEvent.click(screen.getByRole("switch", { name: /guides/i }))
    expect(container.querySelector('[data-slot="canvas-frame-guides"]')).toBeTruthy()
  })

  it("does not render guides when guides is false", () => {
    const { container } = render(<CanvasFrame guides={false}>Content</CanvasFrame>)
    expect(container.querySelector('[data-slot="canvas-frame-guides"]')).toBeNull()
  })

  it("zooms the inner content and updates the readout", () => {
    const { container } = render(<CanvasFrame>Scaled content</CanvasFrame>)
    fireEvent.click(screen.getByRole("button", { name: "Zoom canvas frame in" }))
    expect(screen.getByText("125%")).toBeTruthy()
    const content = container.querySelector('[data-slot="canvas-frame-content"]') as HTMLElement
    expect(content.style.transform).toBe("scale(1.25)")
    fireEvent.click(screen.getByRole("button", { name: "Zoom canvas frame out" }))
    expect(screen.getByText("100%")).toBeTruthy()
    expect(content.style.transform).toBe("scale(1)")
  })

  it("derives the size label from the aspect", () => {
    const { container } = render(<CanvasFrame aspect="1/1">Square</CanvasFrame>)
    expect(screen.getByText("1200 × 1200")).toBeTruthy()
    const surface = container.querySelector('[data-slot="canvas-frame-surface"]') as HTMLElement
    expect(surface.className).toContain("aspect-square")
  })

  it("switches aspect from the example controls", () => {
    const { container } = render(<CanvasFrameDemo />)
    fireEvent.click(screen.getByRole("button", { name: "4/3" }))
    const surface = container.querySelector('[data-slot="canvas-frame-surface"]') as HTMLElement
    expect(surface.className).toContain("aspect-[4/3]")
    expect(screen.getByText("1600 × 1200")).toBeTruthy()
  })

  it("renders decorative corner dots", () => {
    const { container } = render(<CanvasFrame>Content</CanvasFrame>)
    expect(container.querySelectorAll('[data-slot="canvas-frame-corner"]')).toHaveLength(4)
  })
})
