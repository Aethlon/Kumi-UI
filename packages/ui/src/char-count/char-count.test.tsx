import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CharCount, countCharacters } from "./char-count"
import Example from "./examples/char-count"

describe("char-count", () => {
  it("renders the example", () => {
    render(<Example />)
    expect(screen.getByLabelText("Message")).toBeTruthy()
  })

  it("counts code points", () => {
    expect(countCharacters("a😀b")).toBe(3)
  })

  it("updates the live counter, warning and over-limit states", () => {
    render(<CharCount maxLength={10} label="Note" />)
    const field = screen.getByLabelText("Note")
    fireEvent.change(field, { target: { value: "123456789" } })
    expect(screen.getByText(/9 \/ 10/)).toBeTruthy()
    expect(screen.getByText(/1 left/)).toBeTruthy()
    fireEvent.change(field, { target: { value: "12345678901" } })
    expect(screen.getByText(/11 \/ 10/)).toBeTruthy()
    expect(screen.getByText(/1 over/)).toBeTruthy()
    expect(field.getAttribute("aria-invalid")).toBe("true")
  })

  it("calls onChange and supports readout-only mode", () => {
    const onChange = vi.fn()
    const { rerender } = render(<CharCount value="" onChange={onChange} maxLength={20} />)
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "hi" } })
    expect(onChange).toHaveBeenCalledWith("hi")
    rerender(<CharCount showInput={false} count={7} maxLength={20} />)
    expect(screen.getByText(/7 \/ 20/)).toBeTruthy()
    expect(screen.queryByLabelText("Message")).toBeNull()
  })
})
