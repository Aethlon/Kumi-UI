import { render, screen, fireEvent } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { GenerationGrid } from "./generation-grid"
import Example from "./examples/generation-grid"

const items = [
  { id: "a", prompt: "alpha result", seed: 1 },
  { id: "b", prompt: "beta result", seed: 2 },
]

describe("GenerationGrid", () => {
  it("renders cards, placeholders and a count", () => {
    const { container } = render(<GenerationGrid items={items} loadingCount={1} />)
    expect(screen.getByText("alpha result")).toBeTruthy()
    expect(screen.getByText(/03 RESULTS/)).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="generation-grid-placeholder"]')).toHaveLength(1)
  })

  it("reports selection and upscale by id", () => {
    const onSelect = vi.fn()
    const onUpscale = vi.fn()
    render(<GenerationGrid items={items} onSelect={onSelect} onUpscale={onUpscale} />)
    fireEvent.click(screen.getByRole("button", { name: /select generation: alpha/i }))
    expect(onSelect).toHaveBeenCalledWith("a")
    fireEvent.click(screen.getAllByRole("button", { name: "Upscale generation" })[0])
    expect(onUpscale).toHaveBeenCalledWith("a")
  })

  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="generation-grid"]')).toBeTruthy()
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

describe("Generation Grid living example", () => {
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

describe("GenerationGrid interaction upgrade", () => {
  it("stages card entrances in the grid", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="generation-grid"] .s02-list-in')).toBeTruthy()
  })
})
