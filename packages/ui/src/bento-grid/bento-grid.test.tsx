import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { useState } from "react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { BentoGrid, BentoGridItem } from "./bento-grid"
import { bentoGridItemVariants, bentoGridVariants } from "./bento-grid.variants"
import Example from "./examples/bento-grid"

afterEach(cleanup)

describe("BentoGrid", () => {
  it("renders items inside the grid with data attributes", () => {
    const { container } = render(
      <BentoGrid columns="4">
        <BentoGridItem colSpan="2">Wide tile</BentoGridItem>
        <BentoGridItem>Normal tile</BentoGridItem>
      </BentoGrid>,
    )
    expect(container.querySelector('[data-slot="bento-grid"]')?.getAttribute("data-columns")).toBe("4")
    expect(screen.getByText("Wide tile").getAttribute("data-col-span")).toBe("2")
    expect(screen.getByText("Normal tile").getAttribute("data-col-span")).toBe("1")
  })

  it("colSpan 2 applies the responsive span class; full spans all tracks", () => {
    expect(bentoGridItemVariants({ colSpan: "2" })).toContain("sm:col-span-2")
    expect(bentoGridItemVariants({ colSpan: "full" })).toContain("col-span-full")
    expect(bentoGridItemVariants({ rowSpan: "2" })).toContain("sm:row-span-2")
  })

  it("columns/gap variants map to grid utilities", () => {
    expect(bentoGridVariants({ columns: "6" })).toContain("lg:grid-cols-6")
    expect(bentoGridVariants({ columns: "3" })).toContain("lg:grid-cols-3")
    expect(bentoGridVariants({ gap: "lg" })).toContain("sm:gap-6")
  })

  it("reveals tiles once with a bounded stagger", () => {
    const classes = bentoGridVariants()
    expect(classes).toContain("s02-reveal")
    expect(classes).toContain("[&>*:nth-child(2)]:[animation-delay:60ms]")
    expect(classes).toContain("[&>*:nth-child(n+6)]:[animation-delay:300ms]")
  })

  it("surfaces map to token backgrounds", () => {
    expect(bentoGridItemVariants({ surface: "muted" })).toContain("bg-muted/50")
    expect(bentoGridItemVariants({ surface: "accent" })).toContain("bg-accent/60")
    expect(bentoGridItemVariants({ surface: "outline" })).toContain("bg-transparent")
    expect(bentoGridItemVariants()).toContain("border-border/35")
  })

  it("interactive: shuffle rotates tile order", () => {
    function Demo() {
      const [order, setOrder] = useState(["Alpha", "Beta", "Gamma"])
      return (
        <>
          <button
            type="button"
            onClick={() => setOrder(([first, ...rest]) => [...rest, first!])}
          >
            Rotate tiles
          </button>
          <BentoGrid columns="3">
            {order.map((label) => (
              <BentoGridItem key={label}>{label}</BentoGridItem>
            ))}
          </BentoGrid>
        </>
      )
    }
    render(<Demo />)
    const items = document.querySelectorAll('[data-slot="bento-grid-item"]')
    expect(items[0]?.textContent).toBe("Alpha")
    fireEvent.click(screen.getByRole("button", { name: "Rotate tiles" }))
    const rotated = document.querySelectorAll('[data-slot="bento-grid-item"]')
    expect(rotated[0]?.textContent).toBe("Beta")
    expect(rotated[2]?.textContent).toBe("Alpha")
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

describe("BentoGrid living example", () => {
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
