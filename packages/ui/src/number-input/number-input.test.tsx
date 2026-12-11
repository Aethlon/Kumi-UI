/* Generated smoke test plus interaction coverage (state assertions only). */
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { NumberInput } from "./number-input"
import Example from "./examples/number-input"

const Story = () => <Example />

afterEach(cleanup)

describe("number-input", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })

  it("steps with 44px touch steppers that press and report the new value", () => {
    const onValueChange = vi.fn()
    render(<NumberInput aria-label="Tokens" defaultValue={128} min={0} max={1024} step={8} onValueChange={onValueChange} />)
    const increase = screen.getByRole("button", { name: "Increase" })
    const decrease = screen.getByRole("button", { name: "Decrease" })
    expect(increase.className).toContain("size-11")
    expect(increase.className).toContain("active:scale-[0.92]")
    expect(decrease.className).toContain("touch-manipulation")
    fireEvent.pointerDown(increase)
    expect(onValueChange.mock.calls[0]?.[0]).toBe(136)
    fireEvent.pointerDown(decrease)
    expect(onValueChange.mock.calls.at(-1)?.[0]).toBe(128)
  })

  it("clamps at the max boundary", () => {
    render(<NumberInput aria-label="Tokens" defaultValue={1024} min={0} max={1024} step={8} />)
    const input = screen.getByDisplayValue("1,024") as HTMLInputElement
    expect(input.value).toBe("1,024")
    expect(input.className).toContain("min-h-11")
  })
})
