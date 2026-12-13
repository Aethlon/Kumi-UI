import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { RequestRate } from "./request-rate"
import type { RequestRateProps } from "./request-rate.types"
import type { RequestRateVariantProps } from "./request-rate.variants"

const POINTS = [800, 900, 1000, 1100, 1200, 1300, 1343, 900, 850, 950, 1050, 1150]

function renderCard(overrides: Partial<RequestRateProps & RequestRateVariantProps> = {}) {
  return render(
    <RequestRate
      value={1013}
      unit="per minute"
      delta={{ text: "21% vs last hour average", direction: "down" }}
      points={POINTS}
      {...overrides}
    />,
  )
}

function stubChartRect(chart: HTMLElement, width = 120) {
  Object.defineProperty(chart, "getBoundingClientRect", {
    configurable: true,
    value: () => ({
      left: 0,
      top: 0,
      right: width,
      bottom: 96,
      width,
      height: 96,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    }),
  })
}

describe("RequestRate", () => {
  it("renders value, unit, delta, range and axis labels", () => {
    renderCard()
    expect(screen.getByText("1,013")).toBeTruthy()
    expect(screen.getByText("per minute")).toBeTruthy()
    expect(screen.getByText("21% vs last hour average")).toBeTruthy()
    expect(screen.getByText("last hour")).toBeTruthy()
    expect(screen.getByText("60m ago")).toBeTruthy()
    expect(screen.getByText("now")).toBeTruthy()
    expect(screen.getByText("Requests")).toBeTruthy()
  })

  it("renders one bar per point", () => {
    const { container } = renderCard()
    expect(container.querySelectorAll("[data-bar]").length).toBe(POINTS.length)
  })

  it("shows the tooltip on pointer move with the relative time", () => {
    renderCard()
    const chart = screen.getByRole("img")
    stubChartRect(chart)
    // 65px into 120px with 12 points -> index 6 (1343); 60 - round(6/11*60) = 27m ago.
    fireEvent.pointerMove(chart, { clientX: 65 })
    expect(screen.getByText("1,343 requests")).toBeTruthy()
    expect(screen.getByText("27m ago")).toBeTruthy()
  })

  it("shows 'now' for the last point and clears on pointer leave", () => {
    renderCard()
    const chart = screen.getByRole("img")
    stubChartRect(chart)
    fireEvent.pointerMove(chart, { clientX: 119 })
    expect(screen.getByText("1,150 requests")).toBeTruthy()
    expect(screen.getAllByText("now").length).toBeGreaterThan(0)
    fireEvent.pointerLeave(chart)
    fireEvent.mouseLeave(chart)
    expect(screen.queryByText("1,150 requests")).toBeNull()
  })

  it("moves the cursor with ArrowRight/ArrowLeft and clamps at the ends", () => {
    const { container } = renderCard()
    const chart = screen.getByRole("img")
    const live = container.querySelector('[aria-live="polite"]')
    expect(live?.textContent).toBe("")

    fireEvent.keyDown(chart, { key: "ArrowRight" })
    expect(live?.textContent).toBe("800 requests, 60m ago")

    fireEvent.keyDown(chart, { key: "ArrowRight" })
    // 60 - round(1/11*60) = 55m ago.
    expect(live?.textContent).toBe("900 requests, 55m ago")

    fireEvent.keyDown(chart, { key: "ArrowLeft" })
    fireEvent.keyDown(chart, { key: "ArrowLeft" })
    expect(live?.textContent).toBe("800 requests, 60m ago")
  })

  it("honours a custom formatValue for the headline", () => {
    renderCard({ formatValue: (n) => `${n} req` })
    expect(screen.getByText("1013 req")).toBeTruthy()
  })

  it("renders the quiet small variant without the card chrome", () => {
    const { container } = renderCard({ variant: "quiet", size: "sm" })
    const slot = container.querySelector('[data-slot="request-rate"]')
    expect(slot?.className).toContain("bg-transparent")
    expect(screen.getByText("1,013")).toBeTruthy()
  })

  it("exposes data-slot and a labelled focusable chart", () => {
    const { container } = renderCard()
    expect(container.querySelector('[data-slot="request-rate"]')).toBeTruthy()
    const chart = screen.getByRole("img")
    expect(chart.getAttribute("tabindex")).toBe("0")
    expect(chart.getAttribute("aria-label")).toContain("Requests: 1,013 per minute")
    expect(chart.getAttribute("aria-label")).toContain("21% vs last hour average")
  })
})
