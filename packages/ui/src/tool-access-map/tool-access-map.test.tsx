/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ToolAccessMap } from "./tool-access-map"
import Example from "./examples/tool-access-map"

const Story = () => <Example />

describe("tool-access-map", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("shows the printed state word when a tool is focused, with 44px targets", () => {
    render(
      <ToolAccessMap
        agent={{ name: "Atlas", role: "Research agent" }}
        tools={[
          { name: "Search", state: "active", lastCall: "search · 12s ago" },
          { name: "Deploy", state: "failed", lastCall: "deploy · main @ 09:41" },
        ]}
      />,
    )
    const deploy = screen.getByRole("button", { name: /Deploy, failed/ })
    expect(deploy.className).toContain("min-h-11")
    expect(deploy.className).toContain("min-w-11")
    expect(screen.getByText(/HOVER OR FOCUS A TOOL/)).toBeTruthy()
    fireEvent.focus(deploy)
    expect(screen.getByText(/FAILED · deploy · main @ 09:41/)).toBeTruthy()
    expect(screen.getByText(/1 ACTIVE · 0 USED/)).toBeTruthy()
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
