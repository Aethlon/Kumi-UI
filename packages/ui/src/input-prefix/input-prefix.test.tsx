import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { InputPrefix } from "./input-prefix"

describe("InputPrefix", () => {
  it("wraps the input with a decorative prefix slot", () => {
    render(
      <InputPrefix prefix={<span>@</span>}>
        <input aria-label="Handle" />
      </InputPrefix>,
    )
    expect(screen.getByLabelText("Handle")).toBeTruthy()
    const slot = screen.getByText("@").closest('[data-slot="input-prefix-slot"]')
    expect(slot?.getAttribute("aria-hidden")).toBe("true")
  })

  it("reserves start padding for the prefix by size", () => {
    const { container } = render(
      <InputPrefix size="lg" prefix={<span>USD</span>}>
        <input aria-label="Budget" />
      </InputPrefix>,
    )
    expect(container.querySelector('[data-slot="input-prefix"]')?.className).toContain(
      "[&>input]:pl-11",
    )
  })

  it("renders the input without a prefix slot when no prefix is given", () => {
    const { container } = render(
      <InputPrefix>
        <input aria-label="Plain" />
      </InputPrefix>,
    )
    expect(container.querySelector('[data-slot="input-prefix-slot"]')).toBeNull()
    expect(screen.getByLabelText("Plain")).toBeTruthy()
  })
})
