/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { FallbackChain } from "./fallback-chain"
import Example from "./examples/fallback-chain"

const Story = () => <Example />

describe("fallback-chain", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("prints FAILED and OK status words beside latencies", () => {
    render(
      <FallbackChain
        models={[
          { name: "model-a", status: "failed", latency: 812 },
          { name: "model-b", status: "ok", latency: 431 },
        ]}
      />,
    )
    expect(screen.getByText("FAILED")).toBeTruthy()
    expect(screen.getAllByText("OK").length).toBeGreaterThan(0)
    expect(screen.getByText("812 ms")).toBeTruthy()
  })

  it("example hands over the autoplay on pointer interaction", () => {
    const { container } = render(<Story />)
    const shell = container.querySelector("[data-autoplay]")
    expect(shell?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(shell as Element)
    expect(shell?.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByText("SERVED BY MODEL #2")).toBeTruthy()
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
