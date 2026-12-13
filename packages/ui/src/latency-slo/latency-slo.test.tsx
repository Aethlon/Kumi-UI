import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { LatencySlo } from "./latency-slo"

const SERIES_P95 = [120, 150, 180, 210, 240, 270, 189, 320, 380, 200, 170, 189]
const SERIES_P50 = [60, 64, 70, 74, 78, 82, 84, 88, 92, 86, 80, 84]

function chartRect() {
  return {
    x: 0,
    y: 0,
    left: 0,
    top: 0,
    width: 100,
    height: 80,
    right: 100,
    bottom: 80,
    toJSON: () => ({}),
  } as unknown as DOMRect
}

describe("LatencySlo", () => {
  it("renders the header, SLO readout, headline and caption", () => {
    const { container } = render(
      <LatencySlo
        value={189}
        sloMs={300}
        p50={84}
        breaches={11}
        periods={60}
        seriesP95={SERIES_P95}
        seriesP50={SERIES_P50}
      />,
    )
    expect(screen.getByText("Latency, p95")).toBeTruthy()
    expect(screen.getByText("SLO 300ms")).toBeTruthy()
    expect(screen.getByText("189")).toBeTruthy()
    expect(screen.getByText("ms")).toBeTruthy()
    expect(screen.getByText("Over SLO in 11 of 60 periods · p50 84ms")).toBeTruthy()
    expect(container.textContent).toContain("60m ago")
    expect(container.textContent).toContain("now")
  })

  it("exposes the chart as an image with a summary aria-label", () => {
    render(
      <LatencySlo
        value={189}
        sloMs={300}
        p50={84}
        breaches={11}
        periods={60}
        seriesP95={SERIES_P95}
        seriesP50={SERIES_P50}
      />,
    )
    const plot = screen.getByRole("img", {
      name: "Latency, p95: p95 189ms, p50 84ms, SLO 300ms, over SLO in 11 of 60 periods",
    })
    expect(plot).toBeTruthy()
    expect(plot.getAttribute("viewBox")).toBe("0 0 100 40")
    expect(plot.getAttribute("preserveAspectRatio")).toBe("none")
  })

  it("draws stepped p95 and p50 series paths with a 900ms draw-in", () => {
    const { container } = render(
      <LatencySlo value={189} sloMs={300} p50={84} breaches={2} seriesP95={SERIES_P95} seriesP50={SERIES_P50} />,
    )
    const p95 = container.querySelector('path[data-series="p95"]')
    const p50 = container.querySelector('path[data-series="p50"]')
    expect(p95).toBeTruthy()
    expect(p50).toBeTruthy()
    // Stepped path: horizontal then vertical segments per period.
    expect(p95?.getAttribute("d")).toContain("L")
    expect((p95?.getAttribute("d") ?? "").split("L").length).toBeGreaterThan(10)
    expect(p95?.getAttribute("vector-effect")).toBe("non-scaling-stroke")
    expect(p95?.getAttribute("class")).toContain("duration-[900ms]")
    expect(p95?.getAttribute("class")).toContain("ease-[var(--ease-smooth)]")
    expect(p50?.getAttribute("stroke-opacity")).toBe("0.45")
    expect(p95?.getAttribute("stroke-opacity")).toBe("0.7")
  })

  it("strokes segments above the SLO in rose as breach runs", () => {
    const { container } = render(
      <LatencySlo value={189} sloMs={300} p50={84} breaches={2} seriesP95={SERIES_P95} seriesP50={SERIES_P50} />,
    )
    const rose = container.querySelectorAll('path[data-series="p95-breach"]')
    expect(rose.length).toBe(1)
    expect(rose[0]?.getAttribute("stroke")).toBe("var(--rx-rose)")
    expect(rose[0]?.getAttribute("data-breach")).toBe("7-8")
  })

  it("draws a dashed SLO line positioned by the threshold", () => {
    const { container } = render(
      <LatencySlo value={189} sloMs={300} p50={84} breaches={2} seriesP95={SERIES_P95} seriesP50={SERIES_P50} />,
    )
    const line = container.querySelector("[data-slo-line]")
    expect(line).toBeTruthy()
    expect(line?.querySelector(".border-dashed")).toBeTruthy()
    // scaleMax = max(380, 300 * 1.15) = 380, so the line sits at 300 / 380.
    expect((line as HTMLElement | null)?.style.bottom).toBe(`${(300 / 380) * 100}%`)
  })

  it("shows a crosshair tooltip with p95, p50 and time on hover, clearing on leave", () => {
    const { container } = render(
      <LatencySlo value={189} sloMs={300} p50={84} breaches={2} seriesP95={SERIES_P95} seriesP50={SERIES_P50} />,
    )
    const chart = container.querySelector("[data-chart]") as HTMLElement
    expect(chart).toBeTruthy()
    vi.spyOn(chart, "getBoundingClientRect").mockReturnValue(chartRect())

    // Middle of the chart: ratio 0.5 -> index 6 of 12, 12 - 6 = 6m ago.
    fireEvent.pointerMove(chart, { clientX: 50 })

    const tooltip = container.querySelector("[data-tooltip]")
    expect(tooltip).toBeTruthy()
    expect(tooltip?.textContent).toContain("6m ago")
    expect(tooltip?.textContent).toContain("p95 189ms")
    expect(tooltip?.textContent).toContain("p50 84ms")
    expect(container.querySelector("[data-crosshair]")).toBeTruthy()
    expect(chart.getAttribute("data-active-index")).toBe("6")

    fireEvent.pointerLeave(chart)
    expect(container.querySelector("[data-tooltip]")).toBeNull()
    expect(container.querySelector("[data-crosshair]")).toBeNull()
  })

  it("renders the card with no paths when both series are empty", () => {
    const { container } = render(
      <LatencySlo value={189} sloMs={300} p50={84} breaches={0} seriesP95={[]} seriesP50={[]} />,
    )
    expect(container.querySelector('[data-slot="latency-slo"]')).toBeTruthy()
    expect(screen.getByText("Latency, p95")).toBeTruthy()
    expect(screen.getByText("189")).toBeTruthy()
    expect(screen.getByText("Over SLO in 0 of 0 periods · p50 84ms")).toBeTruthy()
    expect(container.querySelectorAll("path").length).toBe(0)
    expect(container.querySelector("[data-slo-line]")).toBeTruthy()
  })

  it("honours a custom formatMs for every readout", () => {
    render(
      <LatencySlo
        value={189}
        sloMs={300}
        p50={84}
        breaches={2}
        seriesP95={SERIES_P95}
        seriesP50={SERIES_P50}
        formatMs={(n) => `${n}.0`}
      />,
    )
    expect(screen.getByText("189.0")).toBeTruthy()
    expect(screen.getByText("SLO 300.0ms")).toBeTruthy()
    expect(screen.getByText("Over SLO in 2 of 12 periods · p50 84.0ms")).toBeTruthy()
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(
      <LatencySlo value={189} sloMs={300} p50={84} breaches={2} seriesP95={SERIES_P95} seriesP50={SERIES_P50} />,
    )
    expect(container.querySelector('[data-slot="latency-slo"]')).toBeTruthy()
  })
})
