import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { InputAdornment } from "./input-adornment"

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
