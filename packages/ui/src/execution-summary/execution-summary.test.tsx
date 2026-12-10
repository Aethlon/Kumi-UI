/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ExecutionSummary } from "./execution-summary"
import Example from "./examples/execution-summary"

const Story = () => <Example />

describe("execution-summary", () => {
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

  it("animates outcome, summary and metric changes", () => {
    const { container, rerender } = render(
      <ExecutionSummary
        outcome="complete"
        summary="All checks pass."
        metrics={[{ label: "Duration", value: "2.4S" }]}
      />,
    )
    expect(container.querySelector('[data-outcome="complete"]')).toBeTruthy()
    expect(container.querySelector("p.s02-reveal")).toBeTruthy()
    expect(container.querySelector("span.s02-check-pop")).toBeTruthy()
    expect(container.querySelector('[data-tone="done"]')?.className).toContain("bg-rx-emerald/12")

    rerender(
      <ExecutionSummary
        outcome="failed"
        summary="One check failed."
        metrics={[{ label: "Duration", value: "3.1S" }]}
      />,
    )
    expect(container.querySelector('[data-outcome="failed"]')).toBeTruthy()
    expect(screen.getByText("failed")).toBeTruthy()
    expect(screen.getByText("3.1S")).toBeTruthy()
  })
})
