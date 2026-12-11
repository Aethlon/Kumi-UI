import { act, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { LighthouseCard } from "./lighthouse-card"
import { LighthouseCardExample } from "./examples/lighthouse-card"

function mockMotionAllowed() {
  vi.spyOn(window, "matchMedia").mockImplementation(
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
      }) as MediaQueryList,
  )
}

describe("LighthouseCard", () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it("renders category scores as meters and an average", () => {
    render(
      <LighthouseCard
        url="app.example.com"
        scores={[
          { label: "Performance", score: 72 },
          { label: "SEO", score: 100 },
        ]}
      />,
    )
    expect(screen.getByText("app.example.com")).toBeTruthy()
    const meters = screen.getAllByRole("meter")
    expect(meters).toHaveLength(2)
    expect(meters[0]?.getAttribute("aria-valuenow")).toBe("72")
    expect(meters[0]?.getAttribute("aria-label")).toBe("Performance")
    expect(screen.getByLabelText("Average score 86 out of 100")).toBeTruthy()
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<LighthouseCard scores={[]} />)
    expect(container.querySelector('[data-slot="lighthouse-card"]')).toBeTruthy()
    expect(screen.getByText(/No audit scores yet/)).toBeTruthy()
  })

  it("clamps out-of-range scores on mount", () => {
    render(
      <LighthouseCard
        scores={[
          { label: "Performance", score: 150 },
          { label: "SEO", score: -10 },
        ]}
      />,
    )
    const meters = screen.getAllByRole("meter")
    expect(meters[0]?.getAttribute("aria-valuenow")).toBe("100")
    expect(meters[1]?.getAttribute("aria-valuenow")).toBe("0")
  })

  it("living example advances the performance score every 2.6s", () => {
    mockMotionAllowed()
    vi.useFakeTimers()
    render(<LighthouseCardExample />)
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).toBe("72")
    expect(screen.getByText("PERFORMANCE / 72")).toBeTruthy()
    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).toBe("84")
    expect(screen.getByText("PERFORMANCE / 84")).toBeTruthy()
    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).toBe("96")
  })

  it("living example stays static under reduced motion (setup default)", () => {
    vi.useFakeTimers()
    render(<LighthouseCardExample />)
    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).toBe("72")
  })
})
