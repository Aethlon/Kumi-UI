/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/sunburst-chart"
import { SunburstChart } from "./sunburst-chart"

const Story = () => <Example />

describe("sunburst-chart", () => {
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

  it("highlights a branch from legend focus and clears on blur", () => {
    const { container } = render(
      <SunburstChart
        title="Traffic"
        data={[
          { label: "Chat", value: 100, children: [{ label: "Threads", value: 100 }] },
          { label: "Files", value: 50 },
        ]}
      />,
    )
    const root = container.querySelector('[data-slot="sunburst-chart"]')
    const chat = container.querySelectorAll("ul button")[0]
    expect(chat?.className).toContain("min-h-11")
    fireEvent.focus(chat as Element)
    expect(root?.getAttribute("data-highlighted")).toBe("outer:Chat")
    expect(chat?.getAttribute("aria-pressed")).toBe("true")
    fireEvent.blur(chat as Element)
    expect(root?.getAttribute("data-highlighted")).toBeNull()
  })

  it("renders the living example with a printed dataset word", () => {
    const { container } = render(<Story />)
    expect(container.querySelector("[data-autoplay]")).toBeTruthy()
    expect(container.textContent).toContain("SHOWING REQUESTS")
  })
})
