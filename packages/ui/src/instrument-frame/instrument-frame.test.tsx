import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { InstrumentFrame } from "./instrument-frame"
import {
  instrumentFrameReadoutValueVariants,
  instrumentFrameVariants,
} from "./instrument-frame.variants"
import Example from "./examples/instrument-frame"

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
    expect(dot?.className).toContain("motion-reduce:animate-none")
  })

  it("exposes token-only variants", () => {
    expect(instrumentFrameVariants({})).toContain("border-border/35")
    expect(instrumentFrameReadoutValueVariants({ tone: "emerald" })).toContain("text-rx-emerald")
  })
})

describe("InstrumentFrameExample", () => {
  it("pauses and resumes telemetry readouts", () => {
    render(<Example />)
    expect(screen.getByText(/Live - tick/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Pause telemetry" }))
    expect(screen.getByText(/Paused - tick/)).toBeTruthy()
    expect(screen.getByRole("button", { name: "Resume telemetry" })).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Reset readouts" }))
    expect(screen.getByText(/tick 0/)).toBeTruthy()
  })
})
