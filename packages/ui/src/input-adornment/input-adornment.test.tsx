import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { InputAdornment } from "./input-adornment"
import Example from "./examples/input-adornment"

describe("InputAdornment", () => {
  it("wraps the input with start and end slots", () => {
    render(
      <InputAdornment start={<span>⌕</span>} end={<span>USD</span>}>
        <input aria-label="Amount" />
      </InputAdornment>,
    )
    expect(screen.getByLabelText("Amount")).toBeTruthy()
    expect(screen.getByText("⌕")).toBeTruthy()
    expect(screen.getByText("USD")).toBeTruthy()
  })

  it("keeps buttons in the end slot clickable", () => {
    const onClear = vi.fn()
    render(
      <InputAdornment end={<button type="button" onClick={onClear}>Clear</button>}>
        <input aria-label="Search" />
      </InputAdornment>,
    )
    fireEvent.click(screen.getByRole("button", { name: "Clear" }))
    expect(onClear).toHaveBeenCalledTimes(1)
  })

  it("tints adornments on focus-within with an eased, reduced-motion-safe tween", () => {
    const { container } = render(
      <InputAdornment start={<span>⌕</span>}>
        <input aria-label="Amount" />
      </InputAdornment>,
    )
    const wrapper = container.querySelector('[data-slot="input-adornment"]')
    expect(wrapper?.className).toContain("group/input-adornment")
    const start = container.querySelector('[data-slot="input-adornment-start"]')
    expect(start?.className).toContain("group-focus-within/input-adornment:text-foreground")
    expect(start?.className).toContain("motion-reduce:transition-none")
  })

  it("hands the living example over, and its clear button is a 44px touch target on mobile", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]") as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
    fireEvent.change(screen.getByLabelText("Search invoices"), { target: { value: "INV-1" } })
    const clear = screen.getByRole("button", { name: "Clear search" })
    expect(clear.className).toContain("min-h-11")
    expect(clear.className).toContain("active:scale-[0.98]")
    fireEvent.click(clear)
    expect(screen.getByText("TYPE TO FILTER")).toBeTruthy()
  })

  it("reserves padding for the slots by size", () => {
    const { container } = render(
      <InputAdornment size="lg">
        <input aria-label="Code" />
      </InputAdornment>,
    )
    const slot = container.querySelector('[data-slot="input-adornment"]')
    expect(slot?.className).toContain("[&>input]:pl-11")
  })
})
