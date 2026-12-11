import * as React from "react"
import { fireEvent, render, screen } from "@testing-library/react"
import { vi, describe, expect, it } from "vitest"

import { GeneratedChartCard } from "./generated-chart-card"
import Example from "./examples/generated-chart-card"

const DATA = [
  { label: "Mon", value: 10 },
  { label: "Tue", value: 20 },
  { label: "Wed", value: 14 },
]

function RegeneratingHarness() {
  const [dataset, setDataset] = React.useState(0)
  const datasets = [
    DATA,
    [
      { label: "Mon", value: 99 },
      { label: "Tue", value: 20 },
      { label: "Wed", value: 14 },
    ],
  ]
  return (
    <GeneratedChartCard
      title="Weekly sessions"
      data={datasets[dataset] ?? DATA}
      insight="Tuesday leads the week."
      range="MAR 2–8 · SESSIONS"
      unit="sessions"
      onRegenerate={() => setDataset(1)}
    />
  )
}

describe("GeneratedChartCard", () => {
  it("renders one SVG bar per datum with the maximum highlighted", () => {
    const { container } = render(
      <GeneratedChartCard title="Weekly sessions" data={DATA} />,
    )
    const bars = container.querySelectorAll(
      '[data-slot="generated-chart-bar"]',
    )
    expect(bars).toHaveLength(3)
    expect(bars[0]?.getAttribute("data-value")).toBe("10")
    expect(bars[1]?.getAttribute("data-highlighted")).toBe("true")
    expect(bars[0]?.hasAttribute("data-highlighted")).toBe(false)
    expect(container.querySelectorAll("svg rect")).toHaveLength(3)
  })

  it("exposes an accessible chart name and per-bar labels", () => {
    render(
      <GeneratedChartCard
        title="Weekly sessions"
        data={DATA}
        insight="Tuesday leads the week."
        range="MAR 2–8 · SESSIONS"
        unit="sessions"
      />,
    )
    expect(
      screen.getByRole("img", {
        name: /Weekly sessions: Tue leads at 20 sessions/,
      }),
    ).toBeTruthy()
    expect(screen.getByRole("img", { name: "Tue: 20 sessions" })).toBeTruthy()
    expect(screen.getByText("Tuesday leads the week.")).toBeTruthy()
    expect(screen.getByText("MAR 2–8 · SESSIONS")).toBeTruthy()
    expect(screen.getByText("AI")).toBeTruthy()
  })

  it("changing data on regenerate updates bar values and highlight", () => {
    const { container } = render(<RegeneratingHarness />)
    let bars = container.querySelectorAll('[data-slot="generated-chart-bar"]')
    expect(bars[0]?.getAttribute("data-value")).toBe("10")

    fireEvent.click(screen.getByRole("button", { name: /Regenerate/ }))

    bars = container.querySelectorAll('[data-slot="generated-chart-bar"]')
    expect(bars[0]?.getAttribute("data-value")).toBe("99")
    expect(bars[0]?.getAttribute("data-highlighted")).toBe("true")
    expect(bars[1]?.hasAttribute("data-highlighted")).toBe(false)
  })

  it("shows the bar value on focus and clears it on blur", () => {
    const { container } = render(
      <GeneratedChartCard title="Weekly sessions" data={DATA} unit="sessions" />,
    )
    const bars = container.querySelectorAll('[data-slot="generated-chart-bar"]')
    fireEvent.focus(bars[0] as Element)
    expect(container.textContent).toContain("10 sessions")
    expect(screen.getByText("10 sessions")).toBeTruthy()

    fireEvent.blur(bars[0] as Element)
    expect(screen.queryByText("10 sessions", { selector: "text" })).toBeNull()
  })

  it("renders an empty state with no bars", () => {
    const { container } = render(
      <GeneratedChartCard title="Empty chart" data={[]} />,
    )
    expect(screen.getByText("No data to chart yet.")).toBeTruthy()
    expect(
      container.querySelectorAll('[data-slot="generated-chart-bar"]'),
    ).toHaveLength(0)
  })

  it("renders the canonical interactive example with a working regenerate", () => {
    const { container } = render(<Example />)
    expect(
      container.querySelectorAll('[data-slot="generated-chart-bar"]'),
    ).toHaveLength(7)
    fireEvent.click(
      screen.getAllByRole("button", { name: /Regenerate/ })[0] as HTMLElement,
    )
    expect(screen.getByText("Tokens by relay")).toBeTruthy()
    expect(
      container
        .querySelector('[data-slot="generated-chart-bar"]')
        ?.getAttribute("data-value"),
    ).toBe("42")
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

describe("Generated Chart Card living example", () => {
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

describe("GeneratedChartCard interaction upgrade", () => {
  it("animates bars once within a short eased tween and gives Regenerate a 44px height", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("rect")?.getAttribute("class") ?? "").toContain("duration-300")
    expect(screen.getAllByRole("button", { name: /Regenerate/ })[0]?.className).toContain("min-h-11")
  })
})
