/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { BillingSchedule } from "./billing-schedule"
import Example from "./examples/billing-schedule"

const Story = () => <Example />

describe("BillingSchedule interactions", () => {
  it("announces the live total and steps quantities with 44px touch steppers", () => {
    const { container } = render(<BillingSchedule />)
    const live = container.querySelector('[aria-live="polite"]') as HTMLElement
    expect(live.textContent).toContain("$810/MO")

    const increase = screen.getByRole("button", { name: "Increase Agent worker seats" })
    expect(increase.className).toContain("size-11")
    expect(increase.className).toContain("active:scale-[0.98]")
    expect(increase.className).toContain("sm:size-6")

    fireEvent.click(increase)
    expect(live.textContent).toContain("$851/MO")
    // The stepped quantity restages with a pop tween.
    const qty = Array.from(container.querySelectorAll("span")).find((s) => s.textContent === "13")
    expect(qty?.className).toContain("s02-pop-in")

    fireEvent.click(screen.getByRole("button", { name: "Decrease Agent worker seats" }))
    fireEvent.click(screen.getByRole("button", { name: "Decrease Agent worker seats" }))
    expect(live.textContent).toContain("$770/MO")
  })

  it("gives numeric fields 44px touch height on small screens", () => {
    const { container } = render(<BillingSchedule />)
    const grid = container.querySelector('[data-slot="billing-schedule"] .grid') as HTMLElement
    expect(grid.className).toContain("max-sm:[&_input]:min-h-11")
  })
})

describe("billing-schedule", () => {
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
