/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/chart-widget"
import { ChartWidget } from "./chart-widget"

const Story = () => <Example />

describe("chart-widget", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("prints the current value and a signed delta with a status dot", () => {
    render(<ChartWidget title="Runs" data={[50, 60]} intervalMs={0} />)
    expect(screen.getByText("60")).toBeTruthy()
    expect(screen.getByText("+20.0%")).toBeTruthy()
    // The jsdom setup reports prefers-reduced-motion, so the stream rests
    // in its printed PAUSED end state instead of ticking.
    expect(screen.getByText("PAUSED")).toBeTruthy()
  })

  it("disables the pause control under reduced motion", () => {
    render(<ChartWidget title="Runs" data={[50, 60]} intervalMs={0} />)
    const pause = screen.getByRole("button", { name: "Pause updates" }) as HTMLButtonElement
    expect(pause.disabled).toBe(true)
    expect(screen.getByText("PAUSED")).toBeTruthy()
  })

  it("keeps the pause control at 44px on coarse pointers", () => {
    render(<ChartWidget title="Runs" data={[50, 60]} intervalMs={0} />)
    expect(screen.getByRole("button", { name: "Pause updates" }).className).toContain(
      "pointer-coarse:min-h-11",
    )
  })

  it("renders the example in the autoplay state", () => {
    const { container } = render(<Story />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getByText("61")).toBeTruthy()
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
