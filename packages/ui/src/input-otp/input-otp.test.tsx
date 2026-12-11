/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { InputOTP, InputOTPGroup, InputOTPSlot } from "./input-otp"
import Example from "./examples/input-otp"

const Story = () => <Example />

describe("InputOTP", () => {
  it("renders 44px touch slots with an eased non-layout transition and filled state", () => {
    const { container } = render(
      <InputOTP maxLength={6} aria-label="One-time code" value="42">
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
      </InputOTP>,
    )
    const slots = container.querySelectorAll('[data-slot="input-otp-slot"]')
    expect(slots).toHaveLength(3)
    expect(slots[0].className).toContain("size-11")
    expect(slots[0].className).toContain("sm:size-9")
    expect(slots[0].className).toContain("ease-[var(--ease-snappy)]")
    expect(slots[0].className).not.toContain("transition-all")
    expect(slots[0].getAttribute("data-filled")).toBe("true")
    expect(slots[1].getAttribute("data-filled")).toBe("true")
    expect(slots[2].getAttribute("data-filled")).toBeNull()
    expect(slots[0].textContent).toBe("4")
    expect(slots[0].querySelector("span")?.className).toContain("s02-check-pop")
  })

  it("hands the living example over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]") as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByText(/INCOMPLETE/i)).toBeTruthy()
  })
})

describe("input-otp", () => {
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
})
