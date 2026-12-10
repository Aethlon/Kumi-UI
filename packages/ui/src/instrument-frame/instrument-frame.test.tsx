import { act, fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { InstrumentFrame } from "./instrument-frame"
import {
  instrumentFrameReadoutValueVariants,
  instrumentFrameVariants,
} from "./instrument-frame.variants"
import Example from "./examples/instrument-frame"

function allowMotion() {
  const original = window.matchMedia
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  })
  return () =>
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      writable: true,
      value: original,
    })
}

describe("InstrumentFrame", () => {
  it("renders header strip, readout strip, body and footer", () => {
    const { container } = render(
      <InstrumentFrame
        title="Run telemetry"
        meta="#A013F"
        statusLabel="Live"
        readouts={[
          { label: "CPU", value: "42%", tone: "brand" },
          { label: "Errors", value: "0", tone: "rose" },
        ]}
        footer={<span>Streaming</span>}
      >
        <p>Instrument body</p>
      </InstrumentFrame>,
    )
    const root = container.querySelector('[data-slot="instrument-frame"]')
    expect(root?.tagName).toBe("SECTION")
    expect(root?.className).toContain("rounded-2xl")
    expect(container.querySelector('[data-slot="instrument-frame-status"]')?.textContent).toBe("Live")
    expect(container.querySelector('[data-slot="instrument-frame-title"]')?.textContent).toBe("Run telemetry")
    const readouts = container.querySelectorAll('[data-slot="instrument-frame-readout-value"]')
    expect(readouts).toHaveLength(2)
    expect(readouts[0]?.className).toContain("text-brand")
    expect(readouts[1]?.className).toContain("text-rx-rose")
    expect(screen.getByText("Streaming")).toBeTruthy()
    expect(screen.getByText("Instrument body")).toBeTruthy()
  })

  it("shows a decorative live dot when no status label is given", () => {
    const { container } = render(
      <InstrumentFrame title="Idle">
        <p>body</p>
      </InstrumentFrame>,
    )
    const dot = container.querySelector('[data-slot="instrument-frame-live-dot"]')
    expect(dot).toBeTruthy()
    expect(dot?.className).toContain("s02-breathe")
  })

  it("exposes token-only variants", () => {
    expect(instrumentFrameVariants({})).toContain("border-border/35")
    expect(instrumentFrameReadoutValueVariants({ tone: "emerald" })).toContain("text-rx-emerald")
  })
})

describe("InstrumentFrameExample", () => {
  it("stays static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getByText(/Live - tick 0/)).toBeTruthy()

    fireEvent.pointerDown(container.querySelector("[data-autoplay]") as HTMLElement)
    expect(container.querySelector('[data-autoplay="handed-over"]')).toBeTruthy()
  })

  it("advances the readouts on the autoplay tick when motion is allowed", () => {
    const restore = allowMotion()
    vi.useFakeTimers()
    try {
      const { container } = render(<Example />)
      expect(container.querySelector('[data-autoplay="on"]')).toBeTruthy()
      expect(screen.getByText("38%")).toBeTruthy()

      act(() => vi.advanceTimersByTime(2400))
      expect(screen.getByText("39%")).toBeTruthy()
      expect(screen.getByText(/Live - tick 1/)).toBeTruthy()
    } finally {
      vi.useRealTimers()
      restore()
    }
  })
})
