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

  it("exposes warn and over states on the root and the bar", () => {
    const { container, rerender } = render(<CharCount value={"a".repeat(250)} onChange={() => {}} maxLength={280} />)
    const root = container.querySelector('[data-slot="char-count"]') as HTMLElement
    const bar = container.querySelector('[data-slot="char-count-bar"]') as HTMLElement
    expect(root.getAttribute("data-state")).toBe("warn")
    expect(bar.className).toContain("bg-rx-amber")
    expect(bar.className).toContain("motion-reduce:transition-none")
    expect(bar.className).toContain("ease-[var(--ease-smooth)]")

    rerender(<CharCount value={"a".repeat(290)} onChange={() => {}} maxLength={280} />)
    expect(root.getAttribute("data-state")).toBe("over")
    expect(bar.className).toContain("bg-rx-rose")
    const counter = container.querySelector(`#${container.querySelector("textarea")?.id}-counter`) as HTMLElement
    expect(counter.getAttribute("aria-atomic")).toBe("true")
  })
})
