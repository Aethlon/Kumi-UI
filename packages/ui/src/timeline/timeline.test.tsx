/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/timeline"

const Story = () => <Example />

describe("timeline", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("centers the rail on the timeline markers", () => {
    const { container } = render(<Story />)
    const list = container.querySelector('[data-slot="timeline"]')
    const marker = container.querySelector('[data-slot="timeline-marker"]')
    // Class math only (jsdom has no layout): marker center = pl-6 (24px) + half of size-3.5 (7px) = 31px.
    const markerCenterX =
      Number(list?.className.match(/pl-(\d+(?:\.\d+)?)/)?.[1]) * 4 +
      (Number(marker?.className.match(/size-(\d+(?:\.\d+)?)/)?.[1]) * 4) / 2
    const railCenterX = Number(list?.className.match(/after:left-\[(\d+(?:\.\d+)?)px\]/)?.[1]) + 0.5
    expect(railCenterX).toBe(markerCenterX)
    // Markers paint above the positioned rail.
    expect(marker?.className).toContain("relative")
    expect(marker?.className).toContain("z-10")
  })

  it("staggers items in on mount and mirrors hover on focus-within", () => {
    const { container } = render(<Story />)
    const list = container.querySelector('[data-slot="timeline"]')
    expect(list?.className).toContain("s02-list-in")
    const marker = container.querySelector('[data-slot="timeline-marker"]')
    expect(marker?.className).toContain("group-focus-within/item:scale-110")
    const title = container.querySelector('[data-slot="timeline-title"]')
    expect(title?.className).toContain("group-focus-within/item:text-foreground")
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
