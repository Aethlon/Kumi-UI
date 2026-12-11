import { fireEvent, render, screen } from "@testing-library/react"
import { ZapIcon as Lightning } from "@kumi/icons"
import { vi, describe, expect, it } from "vitest"

import { FeatureBlock } from "./feature-block"
import type { FeatureBlockItem } from "./feature-block.types"
import Example from "./examples/feature-block"

const FEATURES: readonly FeatureBlockItem[] = [
  {
    id: "streaming",
    icon: <Lightning size={20} weight="light" aria-hidden />,
    title: "Streaming-ready",
    description: "Runs stream in real time with no polling delay.",
  },
  {
    id: "guarded",
    title: "Guarded by default",
    description: "Every run passes approval gates before it ships.",
  },
]

describe("FeatureBlock", () => {
  it("renders the section heading and every feature", () => {
    render(
      <FeatureBlock
        eyebrow="Why Kumi"
        title="Built for agentic work"
        description="Everything a run needs in one quiet section."
        features={FEATURES}
      />,
    )

    expect(screen.getByRole("heading", { level: 2, name: "Built for agentic work" })).toBeTruthy()
    expect(screen.getByText("Why Kumi")).toBeTruthy()
    expect(screen.getByText("Everything a run needs in one quiet section.")).toBeTruthy()
    expect(screen.getByRole("heading", { level: 3, name: "Streaming-ready" })).toBeTruthy()
    expect(screen.getByText("Runs stream in real time with no polling delay.")).toBeTruthy()
    expect(screen.getByRole("heading", { level: 3, name: "Guarded by default" })).toBeTruthy()
  })

  it("exposes data-slots for the section, grid, and cells", () => {
    const { container } = render(<FeatureBlock features={FEATURES} />)

    expect(container.querySelector('[data-slot="feature-block"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="feature-block-cell"]')).toHaveLength(2)
    // The second feature has no icon, so only one tonal square renders.
    expect(container.querySelectorAll('[data-slot="feature-block-icon"]')).toHaveLength(1)
  })

  it("renders the icon in a tonal rounded-lg square", () => {
    const { container } = render(<FeatureBlock features={FEATURES} />)
    const icon = container.querySelector('[data-slot="feature-block-icon"]')

    expect(icon?.className).toContain("rounded-lg")
    expect(icon?.className).toContain("border-border/35")
    expect(icon?.className).toContain("bg-brand/10")
    expect(icon?.className).toContain("text-brand")
    expect(icon?.querySelector("svg")).toBeTruthy()
  })

  it("defaults to three columns and stays single-column on mobile", () => {
    const { container } = render(<FeatureBlock features={FEATURES} />)
    const grid = container.querySelector('[data-slot="feature-block-grid"]')

    expect(grid?.className).toContain("grid-cols-1")
    expect(grid?.className).toContain("sm:grid-cols-2")
    expect(grid?.className).toContain("lg:grid-cols-3")
  })

  it.each([
    ["2", "lg:grid-cols-2"],
    ["3", "lg:grid-cols-3"],
    ["4", "lg:grid-cols-4"],
  ] as const)("applies the %s-column grid class", (columns, expected) => {
    const { container } = render(<FeatureBlock features={FEATURES} columns={columns} />)
    const grid = container.querySelector('[data-slot="feature-block-grid"]')

    expect(grid?.className).toContain("grid-cols-1")
    expect(grid?.className).toContain(expected)
  })

  it("lifts cells on hover with brightness only, no shadow", () => {
    const { container } = render(<FeatureBlock features={FEATURES} />)
    const cell = container.querySelector('[data-slot="feature-block-cell"]') as HTMLElement

    expect(cell.className).toContain("rounded-2xl")
    expect(cell.className).toContain("border-border/35")
    expect(cell.className).toContain("hover:-translate-y-0.5")
    expect(cell.className).toContain("hover:brightness-105")
    expect(cell.className).toContain("motion-reduce:hover:translate-y-0")
    expect(cell.className).not.toContain("shadow")
  })

  it("labels the section by its heading", () => {
    const { container } = render(<FeatureBlock title="Built for agentic work" features={FEATURES} />)
    const section = container.querySelector('[data-slot="feature-block"]') as HTMLElement
    const heading = screen.getByRole("heading", { level: 2 })

    expect(section.getAttribute("aria-labelledby")).toBe(heading.id)
    expect(heading.id).toBeTruthy()
  })

  it("omits the grid when there are no features", () => {
    const { container } = render(<FeatureBlock title="No features yet" features={[]} />)

    expect(screen.getByRole("heading", { level: 2, name: "No features yet" })).toBeTruthy()
    expect(container.querySelector('[data-slot="feature-block-grid"]')).toBeNull()
  })

  it("renders custom children inside the grid instead of features", () => {
    const { container } = render(
      <FeatureBlock title="Custom cells">
        <li data-slot="feature-block-cell">Custom cell</li>
      </FeatureBlock>,
    )

    expect(screen.getByText("Custom cell")).toBeTruthy()
    expect(container.querySelector('[data-slot="feature-block-grid"]')).toBeTruthy()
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

describe("Feature Block living example", () => {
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

    fireEvent.pointerLeave(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("on")
  })
})

describe("FeatureBlock interaction upgrade", () => {
  it("stages the cell grid entrance with reduced-motion collapse classes", () => {
    const { container } = render(<Example />)
    const grid = container.querySelector('[data-slot="feature-block-grid"]')
    expect(grid?.className).toContain("s02-list-in")
    expect(grid?.className).toContain("motion-reduce:[&>*]:animate-none")
  })
})
