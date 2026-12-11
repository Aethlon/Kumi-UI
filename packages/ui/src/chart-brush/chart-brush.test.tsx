import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ChartBrush } from "./chart-brush"
import Example from "./examples/chart-brush"

const DATA = [4, 7, 5, 9, 6, 11, 8, 12, 10, 14]

afterEach(cleanup)

describe("ChartBrush", () => {
  it("renders the preview, window and readout for the default brush", () => {
    const { container } = render(<ChartBrush data={DATA} />)
    expect(container.querySelector('[data-slot="chart-brush"]')).toBeTruthy()
    expect(container.querySelectorAll("[data-brush-bar='selected']").length).toBeGreaterThan(0)
    expect(screen.getByText(/PTS/)).toBeTruthy()
    expect(screen.getByRole("slider", { name: "Brush start" })).toBeTruthy()
    expect(screen.getByRole("slider", { name: "Brush end" })).toBeTruthy()
  })

  it("moves the end handle with the keyboard and reports the change", () => {
    const onBrushChange = vi.fn()
    render(<ChartBrush data={DATA} defaultBrush={[2, 5]} onBrushChange={onBrushChange} />)
    const end = screen.getByRole("slider", { name: "Brush end" })
    fireEvent.keyDown(end, { key: "ArrowRight" })
    expect(onBrushChange).toHaveBeenCalled()
    expect(onBrushChange.mock.calls.at(-1)?.[0]).toEqual([2, 6])
    expect(onBrushChange.mock.calls.at(-1)?.[1]).toEqual(DATA.slice(2, 7))
  })

  it("drags the start handle with pointer events", () => {
    const onBrushChange = vi.fn()
    const { container } = render(
      <ChartBrush data={DATA} defaultBrush={[2, 6]} onBrushChange={onBrushChange} />,
    )
    const track = container.querySelector<HTMLElement>("[data-brush-track]")
    const startHandle = screen.getByRole("slider", { name: "Brush start" })
    expect(track).toBeTruthy()
    vi.spyOn(track as HTMLElement, "getBoundingClientRect").mockReturnValue({
      x: 0, y: 0, left: 0, top: 0, width: 100, height: 56, right: 100, bottom: 56,
      toJSON: () => ({}),
    } as DOMRect)
    fireEvent.pointerDown(startHandle, { clientX: 22, pointerId: 1 })
    fireEvent.pointerMove(track as HTMLElement, { clientX: 44, pointerId: 1 })
    expect(onBrushChange.mock.calls.at(-1)?.[0]).toEqual([4, 6])
  })

  it("resets to the full range and disables controls when disabled", () => {
    const onBrushChange = vi.fn()
    const { rerender } = render(
      <ChartBrush data={DATA} defaultBrush={[2, 5]} onBrushChange={onBrushChange} />,
    )
    fireEvent.click(screen.getByRole("button", { name: /Reset/ }))
    expect(onBrushChange.mock.calls.at(-1)?.[0]).toEqual([0, DATA.length - 1])

    rerender(<ChartBrush data={DATA} defaultBrush={[2, 5]} disabled />)
    expect((screen.getByRole("button", { name: /Reset/ }) as HTMLButtonElement).disabled).toBe(true)
    expect(screen.getByRole("slider", { name: "Brush start" }).getAttribute("tabindex")).toBe("-1")
  })

  it("handles and reset are 44px touch targets with focus and press feedback", () => {
    render(<ChartBrush data={DATA} defaultBrush={[2, 5]} />)
    const start = screen.getByRole("slider", { name: "Brush start" })
    expect(start.className).toContain("min-h-11")
    expect(start.className).toContain("w-11")
    expect(start.className).toContain("focus-visible:ring-3")
    const reset = screen.getByRole("button", { name: /Reset/ })
    expect(reset.className).toContain("min-h-11")
    expect(reset.className).toContain("active:scale-[0.98]")
  })

  it("living example hands over when the brush is driven by keyboard", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.keyDown(screen.getByRole("slider", { name: "Brush end" }), { key: "ArrowRight" })
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByRole("slider", { name: "Brush end" }).getAttribute("aria-valuenow")).toBe("18")
  })

  it("shows an empty state without data", () => {
    render(<ChartBrush data={[]} />)
    expect(screen.getByText(/No data to brush/)).toBeTruthy()
  })
})
