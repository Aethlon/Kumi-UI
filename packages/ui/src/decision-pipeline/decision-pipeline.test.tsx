import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { DecisionPipeline } from "./decision-pipeline"
import Example from "./examples/decision-pipeline"

const STEPS = [
  { label: "Classify", status: "done" as const, cost: "$0.004", tokens: 812 },
  { label: "Draft", status: "running" as const, cost: "$0.011", tokens: 2048 },
  { label: "Reply", status: "pending" as const },
]

describe("DecisionPipeline", () => {
  it("renders its canonical example with resolvable aria references", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="decision-pipeline"]')).toBeTruthy()
    for (const element of container.querySelectorAll("[aria-labelledby],[aria-describedby]")) {
      for (const attr of ["aria-labelledby", "aria-describedby"]) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          expect(container.querySelector(`#${id}`) ?? document.getElementById(id)).toBeTruthy()
        }
      }
    }
  })

  it("reports step progress and sums cost and tokens", () => {
    render(<DecisionPipeline request="Investigate" steps={STEPS} />)
    const meter = screen.getByRole("progressbar", { name: /Decision pipeline progress/ })
    expect(meter.getAttribute("aria-valuenow")).toBe("33")
    expect(meter.getAttribute("aria-valuetext")).toBe("1 of 3 steps done")
    expect(screen.getByText("$0.015")).toBeTruthy()
    expect(screen.getByText("2,860")).toBeTruthy()
  })

  it("marks running steps and animates their indicator without looping under reduced motion", () => {
    const { container } = render(<DecisionPipeline request="Investigate" steps={STEPS} />)
    const running = container.querySelector('[data-status="running"]') as HTMLElement
    expect(running.getAttribute("data-active")).toBe("true")
    expect(running.className).toContain("transition-[background-color,box-shadow,opacity]")
    expect(running.querySelector(".animate-spin")?.getAttribute("class")).toContain(
      "motion-reduce:animate-none",
    )
    expect(container.querySelectorAll('[data-status="done"] .s02-check-pop').length).toBe(1)
  })

  it("keeps the connector and fill transitions reduced-motion safe", () => {
    const { container } = render(<DecisionPipeline request="Investigate" steps={STEPS} />)
    expect(container.querySelector("ol.s02-list-in")).toBeTruthy()
    const fill = container.querySelector('[data-part="pipeline-fill"]') as HTMLElement
    expect(fill.className).toContain("transition-[width]")
    expect(fill.className).toContain("motion-reduce:transition-none")
    expect(fill.style.width.startsWith("33.33")).toBe(true)
  })
})
