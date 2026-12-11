/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { RadialProgress } from "./radial-progress"
import Example from "./examples/radial-progress"

const Story = () => <Example />

describe("radial-progress", () => {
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

  it("exposes progressbar state, clamps, and tweens the ring", () => {
    const { container } = render(<RadialProgress value={130} label="UPTIME" accent />)
    const bar = screen.getByRole("progressbar", { name: "UPTIME" })
    expect(bar).toHaveAttribute("aria-valuenow", "100")
    expect(bar).toHaveAttribute("aria-valuemin", "0")
    expect(bar).toHaveAttribute("aria-valuemax", "100")
    expect(bar).toHaveAttribute("aria-valuetext", "100 percent")
    expect(bar).toHaveAttribute("data-value", "100")
    const ring = container.querySelectorAll("circle")[1]
    expect(ring?.getAttribute("class")).toContain("transition-[stroke-dashoffset]")
    expect(ring?.getAttribute("class")).toContain("ease-[var(--ease-smooth)]")
    expect(ring?.getAttribute("class")).toContain("motion-reduce:transition-none")
    expect(ring?.getAttribute("class")).toContain("text-brand")
  })

  it("renders the living example and hands over on interaction", () => {
    const { container } = render(<Story />)
    const wrap = container.querySelector("[data-autoplay]")
    // The jsdom setup reports prefers-reduced-motion, so the loop is static.
    expect(wrap?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(wrap as Element)
    expect(wrap?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("pauses the living loop on hover when motion is allowed", () => {
    const originalMatchMedia = window.matchMedia
    window.matchMedia = ((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => undefined,
      removeListener: () => undefined,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      dispatchEvent: () => false,
    })) as unknown as typeof window.matchMedia
    const { container } = render(<Story />)
    const wrap = container.querySelector("[data-autoplay]")
    expect(wrap?.getAttribute("data-autoplay")).toBe("on")
    fireEvent.mouseEnter(wrap as Element)
    expect(wrap?.getAttribute("data-autoplay")).toBe("paused")
    fireEvent.mouseLeave(wrap as Element)
    expect(wrap?.getAttribute("data-autoplay")).toBe("on")
    fireEvent.pointerDown(wrap as Element)
    expect(wrap?.getAttribute("data-autoplay")).toBe("handed-over")
    window.matchMedia = originalMatchMedia
  })
})
