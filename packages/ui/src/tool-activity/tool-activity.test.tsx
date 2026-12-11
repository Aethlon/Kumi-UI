/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ToolActivity } from "./tool-activity"
import Example from "./examples/tool-activity"

const Story = () => <Example />

describe("tool-activity", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("inspects a day on focus with 44px dot targets inside a scrollable track", () => {
    const { container } = render(
      <ToolActivity
        days={["Mon", "Tue"]}
        tools={[{ name: "web_search", color: "brand", calls: [3, 5] }]}
      />,
    )
    const dot = screen.getByRole("button", { name: "web_search · Tue · 5 calls" })
    expect(dot.className).toContain("size-11")
    expect(dot.className).toContain("min-h-11")
    expect(container.querySelector(".overflow-x-auto")).toBeTruthy()
    expect(screen.getByText(/Hover or focus a day/)).toBeTruthy()
    fireEvent.focus(dot)
    expect(screen.getByText("web_search · Tue · 5 calls")).toBeTruthy()
    fireEvent.blur(dot)
    expect(screen.getByText(/Hover or focus a day/)).toBeTruthy()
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
