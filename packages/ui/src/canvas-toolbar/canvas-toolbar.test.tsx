import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CanvasToolbar } from "./canvas-toolbar"
import Example from "./examples/canvas-toolbar"

describe("CanvasToolbar", () => {
  it("renders the example with a 100% zoom readout", () => {
    render(<Example />)
    expect(screen.getByText("100%")).toBeTruthy()
    expect(screen.getByRole("toolbar", { name: "Canvas tools" })).toBeTruthy()
  })

  it("steps zoom in and reports the change", () => {
    const onZoomChange = vi.fn()
    render(<CanvasToolbar onZoomChange={onZoomChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }))
    expect(onZoomChange).toHaveBeenCalledWith(125)
    expect(screen.getByText("125%")).toBeTruthy()
  })

  it("switches the active tool", () => {
    const onToolChange = vi.fn()
    render(<CanvasToolbar onToolChange={onToolChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Eraser" }))
    expect(onToolChange).toHaveBeenCalledWith("eraser")
  })

  it("fires save and export actions", () => {
    const onSave = vi.fn()
    const onExport = vi.fn()
    render(<CanvasToolbar onSave={onSave} onExport={onExport} />)
    fireEvent.click(screen.getByRole("button", { name: /save/i }))
    fireEvent.click(screen.getByRole("button", { name: /export/i }))
    expect(onSave).toHaveBeenCalledTimes(1)
    expect(onExport).toHaveBeenCalledTimes(1)
  })
})
