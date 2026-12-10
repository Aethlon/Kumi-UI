import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ChartBrush } from "./chart-brush"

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

  it("shows an empty state without data", () => {
    render(<ChartBrush data={[]} />)
    expect(screen.getByText(/No data to brush/)).toBeTruthy()
  })
})
