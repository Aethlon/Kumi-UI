/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { GuardrailStatus } from "./guardrail-status"
import Example from "./examples/guardrail-status"

const Story = () => <Example />

describe("guardrail-status", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("prints a status word per check and warns in the header badge", () => {
    render(
      <GuardrailStatus
        checks={[
          { label: "Prompt injection", status: "pass" },
          { label: "PII in output", status: "warn", detail: "1 FLAG" },
        ]}
      />,
    )
    expect(screen.getByText("WARNING")).toBeTruthy()
    expect(screen.getByText("Pass")).toBeTruthy()
    expect(screen.getByText("Warn")).toBeTruthy()
  })

  it("example hands over the autoplay on pointer interaction", () => {
    const { container } = render(<Story />)
    const shell = container.querySelector("[data-autoplay]")
    expect(shell?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(shell as Element)
    expect(shell?.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByText("VERDICT WARNING")).toBeTruthy()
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
