/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TokenFlow } from "./token-flow"
import Example from "./examples/token-flow"

const Story = () => <Example />

describe("token-flow", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("highlights a band on keyboard focus, not hover alone", () => {
    render(
      <TokenFlow
        inputs={[{ label: "Chat", value: 1000 }]}
        models={[{ label: "Mini", value: 1000 }]}
        outcomes={[{ label: "Answers", value: 1000 }]}
      />,
    )
    const band = screen.getByRole("img", { name: /Chat → Mini/ })
    expect(band.getAttribute("tabindex")).toBe("0")
    expect(band.getAttribute("opacity")).toBe("0.5")
    fireEvent.focus(band)
    expect(band.getAttribute("opacity")).toBe("0.9")
    fireEvent.blur(band)
    expect(band.getAttribute("opacity")).toBe("0.5")
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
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
