/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/canvas-artifact"
import { CanvasArtifact } from "./canvas-artifact"

const Story = () => <Example />

describe("canvas-artifact", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("stages the drawing surface in and keeps footer actions at 44px on coarse pointers", () => {
    const { container } = render(<CanvasArtifact title="Sketch" version="V1" />)
    const reveal = container.querySelector(".s02-reveal") as HTMLElement
    expect(reveal?.style.animationDuration).toBe("250ms")
    const clear = screen.getByRole("button", { name: /clear/i })
    expect(clear.className).toContain("pointer-coarse:min-h-11")
    const download = screen.getByRole("button", { name: /download/i })
    expect(download.className).toContain("pointer-coarse:min-h-11")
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
