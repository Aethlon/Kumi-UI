import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { InputPrefix } from "./input-prefix"
import Example from "./examples/input-prefix"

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

  it("tints the prefix on focus-within with an eased tween (no hover-only affordance)", () => {
    const { container } = render(
      <InputPrefix prefix={<span>@</span>}>
        <input aria-label="Handle" />
      </InputPrefix>,
    )
    const wrapper = container.querySelector('[data-slot="input-prefix"]')
    expect(wrapper?.className).toContain("group/input-prefix")
    expect(wrapper?.className).toContain("ease-[var(--ease-snappy)]")
    const slot = container.querySelector('[data-slot="input-prefix-slot"]')
    expect(slot?.className).toContain("group-focus-within/input-prefix:text-foreground")
    expect(slot?.className).toContain("transition-[color,opacity]")
    expect(slot?.className).toContain("motion-reduce:transition-none")
  })

  it("hands the living example over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]") as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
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
