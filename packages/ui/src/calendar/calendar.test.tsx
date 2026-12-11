/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { Calendar } from "./calendar"
import Example from "./examples/calendar"

const Story = () => <Example />

describe("Calendar touch targets", () => {
  it("uses 44px day cells that press at 0.98 and select on click", () => {
    const onSelect = vi.fn()
    const selected = new Date(2026, 11, 11)
    const { container } = render(
      <Calendar mode="single" selected={selected} onSelect={onSelect} />,
    )
    const dayButtons = Array.from(container.querySelectorAll<HTMLButtonElement>("button")).filter(
      (b) => /^\d{1,2}$/.test(b.textContent.trim()),
    )
    expect(dayButtons.length).toBeGreaterThan(20)
    for (const button of dayButtons.slice(0, 3)) {
      expect(button.className).toContain("size-11")
      expect(button.className).toContain("active:scale-[0.98]")
      expect(button.className).toContain("sm:size-8")
    }
    // Selected day carries the brand fill through its cell classes.
    expect(container.innerHTML).toContain("bg-brand")
    // Nav buttons are also 44px on touch widths.
    const nav = Array.from(container.querySelectorAll("button")).filter((b) =>
      /previous|next/i.test(b.getAttribute("aria-label") ?? ""),
    )
    expect(nav.length).toBeGreaterThan(0)
    expect(nav[0].className).toContain("size-11")

    const day15 = dayButtons.find((b) => b.textContent.trim() === "15")
    expect(day15).toBeTruthy()
    fireEvent.click(day15 as HTMLButtonElement)
    expect(onSelect).toHaveBeenCalledTimes(1)
    expect((onSelect.mock.calls[0][0] as Date).getDate()).toBe(15)
  })
})

describe("calendar", () => {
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
