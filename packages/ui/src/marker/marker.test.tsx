/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Marker, MarkerContent, MarkerIcon } from "./marker"
import Example from "./examples/marker"

const Story = () => <Example />

describe("marker", () => {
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

  it("carries eased hover/focus/press states and a 44px mobile row", () => {
    const { container } = render(
      <Marker>
        <MarkerIcon aria-hidden />
        <MarkerContent>Run completed in 2.4s</MarkerContent>
      </Marker>,
    )
    const marker = container.querySelector('[data-slot="marker"]')
    expect(marker?.className).toContain("hover:bg-muted/60")
    expect(marker?.className).toContain("focus-within:bg-muted/60")
    expect(marker?.className).toContain("active:scale-[0.99]")
    expect(marker?.className).toContain("max-sm:min-h-11")
    expect(screen.getByText("Run completed in 2.4s")).toBeTruthy()
  })

  it("living example autoplays and hands over on interaction", () => {
    const { container } = render(<Story />)
    const root = container.querySelector("[data-autoplay]")
    expect(["on", "static"]).toContain(root?.getAttribute("data-autoplay"))
    fireEvent.pointerDown(root!)
    expect(root?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
