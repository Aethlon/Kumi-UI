/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { DatePicker } from "./date-picker"
import Example from "./examples/date-picker"

const Story = () => <Example />

describe("date-picker", () => {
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

describe("DatePicker micro-interactions", () => {
  it("renders a 44px trigger whose selected label tweens in, and commits on Today", async () => {
    const onValueChange = vi.fn()
    const selected = new Date(2026, 11, 9)
    render(<DatePicker value={selected} onValueChange={onValueChange} />)
    const trigger = screen.getByRole("button", { name: "Select date" })
    expect(trigger.className).toContain("min-h-11")
    expect(trigger.textContent).toContain("09 Dec 2026")
    expect(trigger.innerHTML).toContain("s02-pop-in")

    fireEvent.click(trigger)
    const today = await screen.findByRole("button", { name: "Today" })
    expect(today.className).toContain("min-h-11")
    const popover = document.querySelector('[data-slot="popover-content"]') as HTMLElement | null
    expect(popover?.className ?? "").toContain("data-open:s02-menu-in")
    fireEvent.click(today)
    expect(onValueChange).toHaveBeenCalledTimes(1)
    expect(onValueChange.mock.calls[0][0]).toBeInstanceOf(Date)
  })

  it("shows the placeholder with no selection", () => {
    render(<DatePicker />)
    expect(screen.getByRole("button", { name: "Select date" }).textContent).toContain("SELECT A DATE")
  })
})
