/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Progress, ProgressLabel, ProgressValue } from "./progress"
import Example from "./examples/progress"

const Story = () => <Example />

describe("progress", () => {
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

  it("tweens the fill with the smooth ease, never the spring overshoot", () => {
    const { container } = render(
      <Progress value={40}>
        <ProgressLabel>Indexing</ProgressLabel>
        <ProgressValue>{(_, value) => `${String(value ?? 0)}%`}</ProgressValue>
      </Progress>,
    )
    const indicator = container.querySelector('[data-slot="progress-indicator"]') as HTMLElement
    expect(indicator.className).toContain("transition-[width]")
    expect(indicator.className).toContain("ease-[var(--ease-smooth)]")
    expect(indicator.className).not.toContain("ease-spring")
    expect(container.textContent).toContain("40%")
  })

  it("hands the living example over on first pointer interaction", () => {
    const { container } = render(<Story />)
    const stage = container.firstElementChild as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
