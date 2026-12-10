import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { DecisionTable } from "./decision-table"
import Example from "./examples/decision-table"

const INPUTS = [{ name: "Plan" }, { name: "Seats" }]
const RULES = [
  { values: ["starter", "1–3"], output: "Shared pool" },
  { values: ["growth", "4–20"], output: "Priority queue" },
]

describe("DecisionTable", () => {
  it("renders its canonical example with resolvable aria references", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="decision-table"]')).toBeTruthy()
    for (const element of container.querySelectorAll("[aria-labelledby],[aria-describedby]")) {
      for (const attr of ["aria-labelledby", "aria-describedby"]) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          expect(container.querySelector(`#${id}`) ?? document.getElementById(id)).toBeTruthy()
        }
      }
    }
  })

  it("marks the matched rule with aria-current and an animated edge", () => {
    const { container, rerender } = render(
      <DecisionTable inputs={INPUTS} rules={RULES} matchedIndex={0} />,
    )
    const first = container.querySelectorAll("tbody tr")[0] as HTMLElement
    expect(first.getAttribute("aria-current")).toBe("true")
    expect(first.getAttribute("data-matched")).toBe("true")
    expect(first.className).toContain("shadow-[inset_2px_0_0_var(--brand)]")
    expect(first.className).toContain("transition-[background-color,box-shadow]")
    expect(first.className).toContain("motion-reduce:transition-none")

    rerender(<DecisionTable inputs={INPUTS} rules={RULES} matchedIndex={1} />)
    const rows = container.querySelectorAll("tbody tr")
    expect((rows[0] as HTMLElement).getAttribute("aria-current")).toBeNull()
    expect((rows[1] as HTMLElement).getAttribute("aria-current")).toBe("true")
  })

  it("staggers rows once on mount and contains its horizontal scroll", () => {
    const { container } = render(<DecisionTable inputs={INPUTS} rules={RULES} />)
    expect(container.querySelector("tbody.s02-list-in")).toBeTruthy()
    const root = container.querySelector('[data-slot="decision-table"]') as HTMLElement
    expect(root.className).toContain("overflow-x-auto")
    expect(root.className).toContain("overscroll-x-contain")
  })

  it("renders an empty state without rules", () => {
    render(<DecisionTable inputs={INPUTS} rules={[]} />)
    expect(screen.getByText("No rules defined.")).toBeTruthy()
    expect(screen.getByText("0")).toBeTruthy()
  })
})
