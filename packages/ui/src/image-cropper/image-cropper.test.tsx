import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ImageCropper } from "./image-cropper"
import Example from "./examples/image-cropper"

describe("ImageCropper", () => {
  it("renders the stage, placeholder and a percentage readout", () => {
    render(<ImageCropper />)
    expect(screen.getByText("No image loaded")).toBeTruthy()
    expect(screen.getByText(/X 15% · Y 15% · W 60% · H 55%/)).toBeTruthy()
    expect(screen.getByLabelText(/crop image area/i)).toBeTruthy()
  })

  it("announces aspect changes and resizes the box", () => {
    const onAspectChange = vi.fn()
    render(<ImageCropper onAspectChange={onAspectChange} />)
    fireEvent.click(screen.getByRole("button", { name: "1:1" }))
    expect(onAspectChange).toHaveBeenCalledWith("square")
    expect(screen.getByRole("button", { name: "1:1" }).getAttribute("aria-pressed")).toBe("true")
  })

  it("moves the box with the keyboard", () => {
    const onCropChange = vi.fn()
    render(<ImageCropper onCropChange={onCropChange} />)
    const box = screen.getByLabelText(/crop image area/i)
    fireEvent.keyDown(box, { key: "ArrowRight" })
    expect(onCropChange).toHaveBeenCalled()
    const last = onCropChange.mock.calls.at(-1)?.[0] as { x: number } | undefined
    expect(last?.x).toBe(17)
  })

  it("resizes with Shift plus arrow keys", () => {
    const onCropChange = vi.fn()
    render(<ImageCropper onCropChange={onCropChange} />)
    fireEvent.keyDown(screen.getByLabelText(/crop image area/i), { key: "ArrowRight", shiftKey: true })
    const last = onCropChange.mock.calls.at(-1)?.[0] as { width: number } | undefined
    expect(last?.width).toBe(58)
  })

  it("tracks the pointer 1:1 while dragging (no geometry transition) and tweens otherwise", () => {
    const { container } = render(<ImageCropper />)
    const box = screen.getByLabelText(/crop image area/i)
    expect(box.className).toContain("transition-[left,top,width,height]")
    expect(box.className).toContain("ease-[var(--ease-smooth)]")
    expect(screen.getByRole("button", { name: "1:1" }).className).toContain("min-h-11")

    fireEvent.pointerDown(box, { clientX: 100, clientY: 100 })
    expect(box.getAttribute("data-dragging")).toBe("true")
    expect(box.className).toContain("transition-none")
    expect(box.className).toContain("cursor-grabbing")

    fireEvent.pointerUp(box)
    expect(box.getAttribute("data-dragging")).toBeNull()
    expect(box.className).toContain("transition-[left,top,width,height]")
    expect(container.querySelector('[data-slot="image-cropper"]')).toBeTruthy()
  })

  it("hands the living example over when the crop box is grabbed", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]") as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(screen.getByLabelText(/crop image area/i))
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("resets the crop", () => {
    render(<ImageCropper />)
    const box = screen.getByLabelText(/crop image area/i)
    fireEvent.keyDown(box, { key: "ArrowRight" })
    fireEvent.click(screen.getByRole("button", { name: /reset crop/i }))
    expect(screen.getByText(/X 15% · Y 15% · W 60% · H 55%/)).toBeTruthy()
  })
})
