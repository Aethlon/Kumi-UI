/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { GuardrailFunnel } from "./guardrail-funnel"
import Example from "./examples/guardrail-funnel"

const Story = () => <Example />

describe("guardrail-funnel", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("prints passed and blocked counts per stage", () => {
    render(
      <GuardrailFunnel
        stages={[{ label: "Incoming prompts", incoming: 12480, blocked: 312 }]}
      />,
    )
    expect(screen.getByText("12,168 passed")).toBeTruthy()
    expect(screen.getByText("312 blocked")).toBeTruthy()
  })

  it("example hands over the autoplay on pointer interaction", () => {
    const { container } = render(<Story />)
    const shell = container.querySelector("[data-autoplay]")
    expect(shell?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(shell as Element)
    expect(shell?.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByText("DELIVERED 11,730")).toBeTruthy()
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
