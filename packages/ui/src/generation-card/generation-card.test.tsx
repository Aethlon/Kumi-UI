import { render, screen, fireEvent } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { GenerationCard } from "./generation-card"
import Example from "./examples/generation-card"

describe("GenerationCard", () => {
  it("renders prompt, seed and actions", () => {
    const onUpscale = vi.fn()
    const onVary = vi.fn()
    const onDownload = vi.fn()
    render(
      <GenerationCard prompt="a red kite over dunes" seed={42} model="Flux" onUpscale={onUpscale} onVary={onVary} onDownload={onDownload} />,
    )
    expect(screen.getByText("a red kite over dunes")).toBeTruthy()
    expect(screen.getByText(/SEED 42/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Upscale generation" }))
    fireEvent.click(screen.getByRole("button", { name: "Vary generation" }))
    fireEvent.click(screen.getByRole("button", { name: "Download generation" }))
    expect(onUpscale).toHaveBeenCalledTimes(1)
    expect(onVary).toHaveBeenCalledTimes(1)
    expect(onDownload).toHaveBeenCalledTimes(1)
  })

  it("shows loading progress", () => {
    render(<GenerationCard prompt="working" status="loading" progress={40} />)
    expect(screen.getByText("40%")).toBeTruthy()
  })

  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="generation-card"]')).toBeTruthy()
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

describe("Generation Card living example", () => {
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

describe("GenerationCard interaction upgrade", () => {
  it("gives icon actions 44px targets and prints the status word beside its dot", () => {
    const { container } = render(<Example />)
    expect(screen.getByRole("button", { name: "Upscale generation" }).className).toContain("min-w-11")
    expect(container.querySelector('[data-slot="generation-card-status-dot"]')).toBeTruthy()
    expect(container.textContent).toContain("Ready")
  })
})
