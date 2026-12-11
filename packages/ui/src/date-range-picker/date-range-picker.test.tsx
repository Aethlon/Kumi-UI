/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { DateRangePicker } from "./date-range-picker"
import Example from "./examples/date-range-picker"

const Story = () => <Example />

describe("date-range-picker", () => {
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

describe("DateRangePicker micro-interactions", () => {
  it("renders a 44px trigger with a tweened range label and a staged popover surface", async () => {
    const onValueChange = vi.fn()
    render(
      <DateRangePicker
        value={{ from: new Date(2026, 11, 3), to: new Date(2026, 11, 9) }}
        onValueChange={onValueChange}
      />,
    )
    const trigger = screen.getByRole("button", { name: "Select date range" })
    expect(trigger.className).toContain("min-h-11")
    expect(trigger.innerHTML).toContain("s02-pop-in")
    expect(trigger.textContent).toContain("03 Dec")

    fireEvent.click(trigger)
    const preset = await screen.findByRole("button", { name: /Last 7 days/ })
    expect(preset.className).toContain("min-h-11")
    const popover = document.querySelector('[data-slot="popover-content"]') as HTMLElement | null
    expect(popover?.className ?? "").toContain("data-open:s02-menu-in")
    expect(popover?.className ?? "").toContain("max-w-[calc(100vw-1.5rem)]")
  })

  it("shows a brand dot beside the printed nights summary, a 44px Done button, and commits on preset", async () => {
    const onValueChange = vi.fn()
    const now = new Date()
    const from = new Date(now)
    from.setHours(0, 0, 0, 0)
    from.setDate(from.getDate() - 6)
    render(<DateRangePicker value={{ from, to: now }} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Select date range" }))
    const preset = await screen.findByRole("button", { name: /Last 7 days/ })
    expect(preset.className).toContain("min-h-11")
    const done = screen.getByRole("button", { name: "Done" })
    expect(done.className).toContain("min-h-11")
    expect(document.body.innerHTML).toContain("bg-brand")
    expect(document.body.textContent).toContain("NIGHTS")
    fireEvent.click(preset)
    expect(onValueChange).toHaveBeenCalledTimes(1)
    const range = onValueChange.mock.calls[0][0]
    expect(range.from).toBeInstanceOf(Date)
    expect(range.to).toBeInstanceOf(Date)
  })
})
