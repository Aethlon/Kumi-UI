import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ImageEditorBar } from "./image-editor-bar"
import Example from "./examples/image-editor-bar"

describe("image-editor-bar", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="image-editor-bar"]')).toBeTruthy()
    expect(screen.getByRole("toolbar", { name: "Image editor tools" })).toBeTruthy()
  })

  it("presses toggle tools and releases them on a second press", () => {
    render(<ImageEditorBar />)
    const crop = screen.getByRole("button", { name: "Crop" })
    expect(crop.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(crop)
    expect(screen.getByRole("button", { name: "Crop" }).getAttribute("aria-pressed")).toBe("true")
    fireEvent.click(screen.getByRole("button", { name: "Crop" }))
    expect(screen.getByRole("button", { name: "Crop" }).getAttribute("aria-pressed")).toBe("false")
  })

  it("gives tools and end actions 44px targets", () => {
    render(<ImageEditorBar />)
    expect(screen.getByRole("button", { name: "Crop" }).className).toContain("min-h-11")
    expect(screen.getByRole("button", { name: "Reset edits" }).className).toContain("min-h-11")
    expect(screen.getByRole("button", { name: "Apply" }).className).toContain("min-h-11")
  })

  it("moves focus with arrow keys across the toolbar", () => {
    render(<ImageEditorBar />)
    const crop = screen.getByRole("button", { name: "Crop" })
    crop.focus()
    fireEvent.keyDown(screen.getByRole("toolbar", { name: "Image editor tools" }), {
      key: "ArrowRight",
    })
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Rotate left" }))
  })

  it("fires momentary actions without pressing the tool", () => {
    render(<ImageEditorBar />)
    fireEvent.click(screen.getByRole("button", { name: "Rotate left" }))
    expect(
      screen.getByRole("button", { name: "Rotate left" }).getAttribute("aria-pressed"),
    ).toBeNull()
  })
})
