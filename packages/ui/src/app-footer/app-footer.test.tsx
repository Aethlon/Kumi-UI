import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { AppFooter } from "./app-footer"
import { appFooterVariants } from "./app-footer.variants"
import Example from "./examples/app-footer"

afterEach(cleanup)

describe("AppFooter", () => {
  it("renders brand, description, status, copyright and dotmatrix version", () => {
    render(
      <AppFooter
        brand="Kumi"
        description="Matte agent interfaces."
        status={<span>All systems nominal</span>}
        copyright="Copyright 2026 Aethlon"
        version="v0.1.0"
      />,
    )
    expect(screen.getByText("Kumi")).toBeTruthy()
    expect(screen.getByText("Matte agent interfaces.")).toBeTruthy()
    expect(screen.getByText("All systems nominal")).toBeTruthy()
    expect(screen.getByText("Copyright 2026 Aethlon")).toBeTruthy()
    expect(screen.getByText("v0.1.0").className).toContain("font-dotmatrix")
    expect(document.querySelector('[data-slot="app-footer"]')?.tagName).toBe("FOOTER")
    expect(document.querySelector('[data-slot="app-footer-separator"]')).toBeTruthy()
  })

  it("wraps children in a labelled footer nav", () => {
    render(
      <AppFooter navLabel="Site">
        <div>
          <h3>Product</h3>
          <a href="#runs">Runs</a>
        </div>
      </AppFooter>,
    )
    expect(screen.getByRole("navigation", { name: "Site" })).toBeTruthy()
    expect(screen.getByRole("link", { name: "Runs" }).getAttribute("href")).toBe("#runs")
  })

  it("renders bare when no slots are given", () => {
    const { container } = render(<AppFooter />)
    expect(container.querySelector('[data-slot="app-footer"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="app-footer-separator"]')).toBeNull()
  })

  it("variants map to token surfaces", () => {
    expect(appFooterVariants({ surface: "muted" })).toContain("bg-muted/50")
    expect(appFooterVariants({ surface: "borderless" })).toContain("border-transparent")
    expect(appFooterVariants()).toContain("border-border/35")
  })

  it("collapses the status slot inline instead of snapping it away", () => {
    const { container, rerender } = render(<AppFooter brand="Kumi" />)
    const status = () => container.querySelector('[data-slot="app-footer-status"]')
    expect(status()?.getAttribute("data-empty")).toBe("true")
    expect(status()?.className).toContain("grid-rows-[1fr]")
    expect(status()?.className).toContain("transition-[grid-template-rows,opacity]")
    expect(status()?.className).toContain("data-[empty=true]:grid-rows-[0fr]")
    expect(status()?.className).toContain("motion-reduce:transition-none")

    rerender(<AppFooter brand="Kumi" status={<span>Nominal</span>} />)
    expect(status()?.getAttribute("data-empty")).toBeNull()
    expect(screen.getByText("Nominal")).toBeTruthy()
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

describe("AppFooter living example", () => {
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
