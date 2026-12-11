/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/code-artifact"
import { CodeArtifact } from "./code-artifact"

const Story = () => <Example />

describe("code-artifact", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("stages code changes in with a short reveal", () => {
    const { container, rerender } = render(
      <CodeArtifact filename="a.ts" version="V1" code="one" />,
    )
    const first = container.querySelector(".s02-reveal") as HTMLElement
    expect(first?.style.animationDuration).toBe("250ms")
    rerender(<CodeArtifact filename="a.ts" version="V2" code="two" />)
    const second = container.querySelector(".s02-reveal") as HTMLElement
    expect(second?.style.animationDuration).toBe("250ms")
    expect(screen.getByText("two")).toBeTruthy()
  })

  it("renders the example in the autoplay state and hands over on pointer down", () => {
    const { container } = render(<Story />)
    const stage = container.querySelector("[data-autoplay]") as HTMLElement
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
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
