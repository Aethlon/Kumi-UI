import { render, screen, fireEvent } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SeedControl } from "./seed-control"
import Example from "./examples/seed-control"

describe("SeedControl", () => {
  it("randomizes via the dice button and reports the new seed", () => {
    const onValueChange = vi.fn()
    render(<SeedControl value={42107} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Randomize seed" }))
    expect(onValueChange).toHaveBeenCalledTimes(1)
    expect(typeof onValueChange.mock.calls[0][0]).toBe("number")
  })

  it("disables input and dice when locked", () => {
    render(<SeedControl value={7} locked />)
    expect(screen.getByLabelText("Seed")).toHaveProperty("disabled", true)
    expect(screen.getByRole("button", { name: "Randomize seed" })).toHaveProperty("disabled", true)
  })

  it("edits the seed digits", () => {
    const onValueChange = vi.fn()
    render(<SeedControl value={7} onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText("Seed"), { target: { value: "123" } })
    expect(onValueChange).toHaveBeenCalledWith(123)
  })

  it("announces locked state with a printed word and indicator", () => {
    const { container } = render(<SeedControl value={7} locked />)
    const state = container.querySelector('[data-slot="seed-control-state"]')
    expect(state?.textContent).toContain("LOCKED")
  })

  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="seed-control"]')).toBeTruthy()
  })
})
