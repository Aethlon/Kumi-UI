import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { DecisionInbox } from "./decision-inbox"
import Example from "./examples/decision-inbox"

const ITEMS = [
  { id: "d1", prompt: "Ship the canary?", optionA: "Wait", optionB: "Deploy" },
  { id: "d2", prompt: "Archive spans?", optionA: "Purge", optionB: "Archive" },
]

describe("DecisionInbox", () => {
  it("renders its canonical example with resolvable aria references", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="decision-inbox"]')).toBeTruthy()
    for (const element of container.querySelectorAll("[aria-labelledby],[aria-describedby]")) {
      for (const attr of ["aria-labelledby", "aria-describedby"]) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          expect(container.querySelector(`#${id}`) ?? document.getElementById(id)).toBeTruthy()
        }
      }
    }
  })

  it("records a choice, updates the resolved meter and can undo it", () => {
    const onDecide = vi.fn()
    const { container } = render(<DecisionInbox items={ITEMS} onDecide={onDecide} />)

    const meter = screen.getByRole("progressbar", { name: /Open decisions resolved/ })
    expect(meter.getAttribute("aria-valuenow")).toBe("0")
    expect(screen.getByText("2 OPEN")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Deploy" }))
    expect(onDecide).toHaveBeenCalledWith("d1", "Deploy")
    expect(meter.getAttribute("aria-valuenow")).toBe("50")
    expect(screen.getByText("1 OPEN")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Undo" }))
    expect(meter.getAttribute("aria-valuenow")).toBe("0")
    expect(container.querySelectorAll('[role="progressbar"]').length).toBe(1)
  })

  it("keeps eased, reduced-motion-safe motion state on the surface", () => {
    const { container } = render(<DecisionInbox items={ITEMS} />)
    expect(container.querySelector("ul.s02-list-in")).toBeTruthy()
    const fill = container.querySelector('[data-part="decided-fill"]') as HTMLElement
    expect(fill.className).toContain("transition-[width]")
    expect(fill.className).toContain("motion-reduce:transition-none")
    const option = screen.getByRole("button", { name: "Wait" })
    expect(option.className).toContain("min-h-11")
    expect(option.className).toContain("active:scale-[0.98]")
  })
})
