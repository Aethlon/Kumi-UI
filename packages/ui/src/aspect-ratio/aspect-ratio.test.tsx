import { fireEvent, render } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ASPECT_RATIO_PRESETS, AspectRatio } from "./aspect-ratio"
import Example from "./examples/aspect-ratio"

describe("AspectRatio", () => {
  it("resolves a preset into the --ratio custom property", () => {
    const { container } = render(<AspectRatio preset="4/3" />)
    const root = container.querySelector('[data-slot="aspect-ratio"]') as HTMLElement
    expect(root.style.getPropertyValue("--ratio")).toBe(String(4 / 3))
    expect(root.getAttribute("data-ratio")).toBe(String(4 / 3))
    expect(root.getAttribute("data-preset")).toBe("4/3")
    expect(root.className).toContain("aspect-(--ratio)")
  })

  it("lets an explicit ratio win over the preset", () => {
    const { container } = render(<AspectRatio preset="1/1" ratio={2} />)
    const root = container.querySelector('[data-slot="aspect-ratio"]') as HTMLElement
    expect(root.style.getPropertyValue("--ratio")).toBe("2")
  })

  it("ships the named presets", () => {
    expect(ASPECT_RATIO_PRESETS["16/9"]).toBeCloseTo(16 / 9)
    expect(ASPECT_RATIO_PRESETS["21/9"]).toBeCloseTo(21 / 9)
    expect(ASPECT_RATIO_PRESETS["9/16"]).toBeCloseTo(9 / 16)
  })

  it("renders its canonical example with a keyed ratio label", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="aspect-ratio"]')?.getAttribute("data-preset")).toBe("16/9")
    const label = container.querySelector(".s02-reveal") as HTMLElement
    expect(label.textContent).toContain("16 / 9")
    expect(label.style.animationDuration).toBe("200ms")
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Example />)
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

/* jsdom reports prefers-reduced-motion: reduce by default; this helper lets a
   test observe the motion-allowed states without touching wall-clock timers. */
function motionEnabled() {
  return vi.spyOn(window, "matchMedia").mockImplementation(
    (query: string) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(() => false),
      }) as unknown as MediaQueryList,
  )
}

describe("AspectRatio living example", () => {
  it("stays static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")

    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("pauses on hover when motion is allowed", () => {
    const spy = motionEnabled()
    const { container } = render(<Example />)
    spy.mockRestore()

    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("on")

    fireEvent.pointerEnter(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("paused")
  })
})
