/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { RetrievalResult } from "./retrieval-result"
import Example from "./examples/retrieval-result"

const Story = () => <Example />

describe("retrieval-result", () => {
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

  it("prints the tier word beside the coloured meter at every tier", () => {
    const { container, rerender } = render(
      <RetrievalResult rank={1} score={0.92} source="HANDBOOK" text="Strong match." />,
    )
    expect(screen.getByText("High relevance")).toBeTruthy()
    expect(screen.getByRole("meter", { name: "Relevance 92 percent" })).toBeTruthy()
    expect(container.querySelector('[data-slot="retrieval-result"]')?.getAttribute("data-tier")).toBe(
      "high",
    )

    rerender(<RetrievalResult rank={2} score={0.55} text="Somewhat relevant." />)
    expect(screen.getByText("Medium relevance")).toBeTruthy()

    rerender(<RetrievalResult rank={3} score={0.31} text="Weak match." />)
    expect(screen.getByText("Low relevance")).toBeTruthy()
    expect(
      container.querySelector('[data-slot="retrieval-result"]')?.getAttribute("data-tier"),
    ).toBe("low")
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByText("High relevance")).toBeTruthy()
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
