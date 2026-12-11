import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ChartZoom } from "./chart-zoom"

const DATA = [4, 7, 5, 9, 6, 11, 8, 12, 10, 14, 9, 13, 16, 12, 15, 18]

afterEach(cleanup)

describe("ChartZoom", () => {
  it("fits all bars at 1× and disables zoom out", () => {
    const { container } = render(<ChartZoom data={DATA} />)
    expect(container.querySelector('[data-slot="chart-zoom"]')).toBeTruthy()
    expect(screen.getByText(/1\.0× · 16 OF 16 PTS/)).toBeTruthy()
    expect((screen.getByRole("button", { name: "Zoom out" }) as HTMLButtonElement).disabled).toBe(true)
    const track = container.querySelector<HTMLElement>("[data-chart-zoom-track]")
    expect(track?.style.width).toBe("100%")
  })

  it("zooms in, pans and resets through the controls", () => {
    const onZoomChange = vi.fn()
    const { container } = render(<ChartZoom data={DATA} onZoomChange={onZoomChange} />)
    const track = container.querySelector<HTMLElement>("[data-chart-zoom-track]")

    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }))
    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }))
    expect(onZoomChange.mock.calls.at(-1)?.[0]).toBe(2)
    expect(track?.style.width).toBe("200%")
    expect(screen.getByText(/8 OF 16 PTS/)).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Pan right" }))
    expect(track?.style.transform).toContain("translateX(-")
    expect(screen.getByText("25%")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Reset zoom" }))
    expect(onZoomChange.mock.calls.at(-1)?.[0]).toBe(1)
    expect(track?.style.width).toBe("100%")
  })

  it("respects a controlled zoom and the disabled state", () => {
    render(<ChartZoom data={DATA} zoom={3} disabled />)
    expect(screen.getByText(/3\.0×/)).toBeTruthy()
    expect((screen.getByRole("button", { name: "Zoom in" }) as HTMLButtonElement).disabled).toBe(true)
  })

  it("shows an empty state without data", () => {
    render(<ChartZoom data={[]} />)
    expect(screen.getByText(/No data to zoom/)).toBeTruthy()
  })

  it("grows bars from zero on mount and gives controls a 44px press target", () => {
    render(<ChartZoom data={DATA} />)
    const zoomIn = screen.getByRole("button", { name: "Zoom in" })
    expect(zoomIn.className).toContain("size-11")
    expect(zoomIn.className).toContain("active:scale-[0.98]")
    const bars = document.querySelectorAll("[data-chart-zoom-bar]")
    expect(bars.length).toBe(DATA.length)
    expect((bars[0] as HTMLElement).style.transitionDelay).toBe("0ms")
    expect((bars[bars.length - 1] as HTMLElement).style.transitionDelay).toBe(
      `${Math.min((DATA.length - 1) * 20, 240)}ms`,
    )
  })

  it("reveals pan controls with a staged pop once zoomed", () => {
    render(<ChartZoom data={DATA} />)
    expect(screen.queryByRole("group", { name: "Pan controls" })).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }))
    const pan = screen.getByRole("group", { name: "Pan controls" })
    expect(pan.className).toContain("s02-pop-in")
  })
})
