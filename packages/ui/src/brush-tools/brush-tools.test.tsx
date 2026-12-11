import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { BrushTools } from "./brush-tools"
import Example from "./examples/brush-tools"

describe("BrushTools", () => {
  it("renders the example with undo history wired", () => {
    render(<Example />)
    expect(screen.getByText(/HISTORY 0 UNDO/)).toBeTruthy()
    expect(screen.getByRole("button", { name: "Undo brush change" })).toBeTruthy()
  })

  it("toggles the eraser and reports the full next state", () => {
    const onChange = vi.fn()
    render(<BrushTools defaultBrushSize={36} defaultHardness={60} onChange={onChange} />)
    fireEvent.click(screen.getByRole("switch"))
    expect(onChange).toHaveBeenCalledWith({ size: 36, hardness: 60, eraser: true })
    expect(screen.getByText(/ERASE/)).toBeTruthy()
  })

  it("calls undo and redo only when enabled", () => {
    const onUndo = vi.fn()
    const onRedo = vi.fn()
    render(<BrushTools canUndo canRedo={false} onUndo={onUndo} onRedo={onRedo} />)
    fireEvent.click(screen.getByRole("button", { name: "Undo brush change" }))
    expect(onUndo).toHaveBeenCalledTimes(1)
    const redo = screen.getByRole("button", { name: "Redo brush change" }) as HTMLButtonElement
    expect(redo.disabled).toBe(true)
  })

  it("example undo restores the previous tool state", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("switch"))
    expect(screen.getByText(/HISTORY 1 UNDO/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Undo brush change" }))
    expect(screen.getByText(/HISTORY 0 UNDO/)).toBeTruthy()
    expect(screen.queryByText(/ERASE/)).toBeNull()
  })

  it("renders the example in the autoplay state and grows history buttons on coarse pointers", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getByRole("button", { name: "Undo brush change" }).className).toContain(
      "pointer-coarse:min-h-11",
    )
    expect(screen.getByRole("button", { name: "Redo brush change" }).className).toContain(
      "pointer-coarse:min-w-11",
    )
  })
})
