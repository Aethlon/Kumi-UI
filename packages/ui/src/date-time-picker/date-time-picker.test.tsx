/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { DateTimePicker } from "./date-time-picker"
import Example from "./examples/date-time-picker"

const Story = () => <Example />

describe("date-time-picker", () => {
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

describe("DateTimePicker micro-interactions", () => {
  it("renders a 44px trigger, a staged popover, and 44px hour/minute selects", async () => {
    const onValueChange = vi.fn()
    render(<DateTimePicker value={new Date(2026, 11, 9, 8, 41)} onValueChange={onValueChange} />)
    const trigger = screen.getByRole("button", { name: "Select date and time" })
    expect(trigger.className).toContain("min-h-11")
    expect(trigger.innerHTML).toContain("s02-pop-in")
    expect(trigger.textContent).toContain("08:41")

    fireEvent.click(trigger)
    const hour = await screen.findByLabelText("Hour")
    const minute = screen.getByLabelText("Minute")
    expect((hour as HTMLElement).className).toContain("min-h-11")
    expect((minute as HTMLElement).className).toContain("min-h-11")
    const done = screen.getByRole("button", { name: "Done" })
    expect(done.className).toContain("min-h-11")
    const popover = document.querySelector('[data-slot="popover-content"]') as HTMLElement | null
    expect(popover?.className ?? "").toContain("data-open:s02-menu-in")
    expect(document.body.innerHTML).toContain("bg-brand")
  })
})
