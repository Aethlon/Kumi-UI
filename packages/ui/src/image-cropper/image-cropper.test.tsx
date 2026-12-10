import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ImageCropper } from "./image-cropper"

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

  it("resets the crop", () => {
    render(<ImageCropper />)
    const box = screen.getByLabelText(/crop image area/i)
    fireEvent.keyDown(box, { key: "ArrowRight" })
    fireEvent.click(screen.getByRole("button", { name: /reset crop/i }))
    expect(screen.getByText(/X 15% · Y 15% · W 60% · H 55%/)).toBeTruthy()
  })
})
