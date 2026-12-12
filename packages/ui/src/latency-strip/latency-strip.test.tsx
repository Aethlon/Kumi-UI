import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { LatencyStrip } from "./latency-strip"
import type { LatencyPoint } from "./latency-strip.types"

const POINTS: LatencyPoint[] = [
  { id: "r1", ms: 100 },
  { id: "r2", ms: 180 },
  { id: "r3", ms: 220 },
  { id: "r4", ms: 340 },
  { id: "r5", ms: 480 },
  { id: "r6", ms: 640 },
  { id: "r7", ms: 820 },
  { id: "r8", ms: 1200 },
]

describe("LatencyStrip", () => {
  it("renders the header label and nearest-rank p50/p95 summary", () => {
    const { container } = render(<LatencyStrip points={POINTS} />)
    expect(screen.getByText("Latency")).toBeTruthy()
    // n=8: p50 = 4th value (340), p95 = 8th value (1200) by nearest rank.
    expect(container.textContent).toContain("p50 340ms · p95 1200ms")
    expect(container.textContent).toContain("MIN 100ms")
    expect(container.textContent).toContain("MAX 1200ms")
  })

  it("exposes the plot as an image with a p50/p95 aria-label", () => {
    render(<LatencyStrip points={POINTS} label="API latency" />)
    const plot = screen.getByRole("img", {
      name: "API latency: p50 340ms, p95 1200ms, min 100ms, max 1200ms, 8 points",
    })
    expect(plot).toBeTruthy()
  })

  it("draws p50 and p95 percentile markers by default", () => {
    const { container } = render(<LatencyStrip points={POINTS} />)
    expect(container.querySelectorAll("[data-percentile]").length).toBe(2)
    expect(container.querySelector('[data-percentile="p50"]')).toBeTruthy()
    expect(container.querySelector('[data-percentile="p95"]')).toBeTruthy()
  })

  it("hides percentiles when showPercentiles is false", () => {
    const { container } = render(<LatencyStrip points={POINTS} showPercentiles={false} />)
    expect(container.querySelectorAll("[data-percentile]").length).toBe(0)
    expect(container.textContent).not.toContain("p50")
  })

  it("tones columns by the default thresholds, rose above 1000ms", () => {
    const { container } = render(
      <LatencyStrip
        points={[
          { id: "fast", ms: 120 },
          { id: "sky", ms: 400 },
          { id: "amber", ms: 800 },
          { id: "rose", ms: 1400 },
        ]}
      />,
    )
    expect(container.querySelector('[data-slot-column="fast"]')?.getAttribute("data-tone")).toBe("fast")
    expect(container.querySelector('[data-slot-column="sky"]')?.getAttribute("data-tone")).toBe("sky")
    expect(container.querySelector('[data-slot-column="amber"]')?.getAttribute("data-tone")).toBe("amber")
    const rose = container.querySelector('[data-slot-column="rose"]')
    expect(rose?.getAttribute("data-tone")).toBe("rose")
    expect(rose?.querySelector(".bg-rx-rose")).toBeTruthy()
  })

  it("renders nothing when points is empty", () => {
    const { container } = render(<LatencyStrip points={[]} />)
    expect(container.querySelector('[data-slot="latency-strip"]')).toBeNull()
    expect(container.textContent).toBe("")
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<LatencyStrip points={POINTS} />)
    expect(container.querySelector('[data-slot="latency-strip"]')).toBeTruthy()
  })
})
