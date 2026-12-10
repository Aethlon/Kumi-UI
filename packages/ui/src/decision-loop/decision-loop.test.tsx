import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { DecisionLoop } from "./decision-loop"
import Example from "./examples/decision-loop"

const STAGES = [
  { label: "Observe", state: "done" as const },
  { label: "Evaluate", state: "current" as const },
  { label: "Act", state: "pending" as const },
]

describe("DecisionLoop", () => {
  it("renders its canonical example with resolvable aria references", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="decision-loop"]')).toBeTruthy()
    for (const element of container.querySelectorAll("[aria-labelledby],[aria-describedby]")) {
      for (const attr of ["aria-labelledby", "aria-describedby"]) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          expect(container.querySelector(`#${id}`) ?? document.getElementById(id)).toBeTruthy()
        }
      }
    }
  })

  it("announces the done count and renders stage states", () => {
    const { container } = render(<DecisionLoop stages={STAGES} />)
    expect(screen.getByText("1 / 3 DONE")).toBeTruthy()
    expect(container.querySelectorAll('[data-state="done"]').length).toBe(1)
    expect(container.querySelectorAll('[data-state="current"]').length).toBe(1)
    expect(container.querySelectorAll('[data-state="pending"]').length).toBe(1)
  })

  it("tweens the outcome state instead of swapping instantly", () => {
    const { container, rerender } = render(<DecisionLoop stages={STAGES} outcome="pending" />)
    const root = container.querySelector('[data-slot="decision-loop"]') as HTMLElement
    expect(root.getAttribute("data-outcome")).toBe("pending")
    expect(container.querySelector('[data-active]')).toBeNull()

    rerender(<DecisionLoop stages={STAGES} outcome="pass" />)
    expect(root.getAttribute("data-outcome")).toBe("pass")
    const passCard = container.querySelector('[data-part="outcome-pass"]') as HTMLElement
    expect(passCard.className).toContain("transition-[background-color,box-shadow]")
    expect(passCard.className).toContain("motion-reduce:transition-none")

    rerender(<DecisionLoop stages={STAGES} outcome="fail" />)
    expect(root.getAttribute("data-outcome")).toBe("fail")
    expect(screen.getByText("FAIL").closest("[data-active]")).toBeTruthy()
  })

  it("staggers the stage list once on mount", () => {
    const { container } = render(<DecisionLoop stages={STAGES} />)
    expect(container.querySelector("ol.s02-list-in")).toBeTruthy()
  })
})
