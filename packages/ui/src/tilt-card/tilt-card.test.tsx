import { fireEvent, render } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/tilt-card"

const Story = () => <Example />

describe("tilt-card", () => {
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

  it("gates tilt off under reduced motion and leaves the surface untransformed", () => {
    const { container } = render(<Story />)
    const surface = container.querySelector<HTMLElement>('[data-slot="tilt-card"]')
    // tests/setup.ts reports prefers-reduced-motion: reduce.
    expect(surface?.getAttribute("data-gated")).toBe("true")
    expect(surface?.style.transform).toBe("none")

    fireEvent.pointerMove(surface as HTMLElement, { clientX: 40, clientY: 20 })
    expect(surface?.style.transform).toBe("none")
  })

  it("settles back on pointer leave", () => {
    const { container } = render(<Story />)
    const surface = container.querySelector('[data-slot="tilt-card"]')
    expect(surface?.getAttribute("data-settling")).toBe("false")
    fireEvent.pointerLeave(surface as HTMLElement)
    expect(surface?.getAttribute("data-settling")).toBe("true")
    expect(surface?.getAttribute("style")).toContain("260ms")
  })

  it("uses a neutral specular glare instead of a brand tint", () => {
    const { container } = render(<Story />)
    const glare = container.querySelector<HTMLElement>('[data-slot="tilt-card-glare"]')
    expect(glare?.style.background).toContain("var(--foreground)")
    expect(glare?.style.background).not.toContain("var(--brand)")
  })

  it("parks the living loop under reduced motion", () => {
    const { container } = render(<Story />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
  })
})
