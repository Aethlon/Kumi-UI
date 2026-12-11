import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { VitalsCard } from "./vitals-card"
import Example from "./examples/vitals-card"

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe("VitalsCard", () => {
  it("renders bpm, spo2, temp and the mini ecg", () => {
    const { container } = render(<VitalsCard bpm={72} spo2={98} temp={36.6} />)
    expect(container.querySelector('[data-slot="vitals-card"]')).toBeTruthy()
    expect(container.querySelector('[data-vitals-cell="bpm"]')?.textContent).toContain("72")
    expect(container.querySelector('[data-vitals-cell="spo2"]')?.textContent).toContain("98")
    expect(container.querySelector('[data-vitals-cell="temp"]')?.textContent).toContain("36.6")
    expect(container.querySelector('[data-slot="ecg-line"]')).toBeTruthy()
    expect(container.querySelector("[data-ecg-sweep]")).toBeTruthy()
    expect(screen.getByText("RESTING RANGE")).toBeTruthy()
  })

  it("hides the temp cell when temp is omitted", () => {
    const { container } = render(<VitalsCard bpm={72} />)
    expect(container.querySelector('[data-vitals-cell="temp"]')).toBeNull()
  })

  it("pauses the sweep and the bpm walk", () => {
    const onRunningChange = vi.fn()
    const { container } = render(
      <VitalsCard bpm={72} intervalMs={1000} onRunningChange={onRunningChange} />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Pause monitoring" }))
    expect(onRunningChange).toHaveBeenCalledWith(false)
    expect(container.querySelector("[data-ecg-sweep]")).toBeNull()
    const held = container.querySelector('[data-vitals-cell="bpm"]')?.textContent
    act(() => { vi.advanceTimersByTime(3000) })
    expect(container.querySelector('[data-vitals-cell="bpm"]')?.textContent).toBe(held)
  })

  it("gives the pause control a 44px eased press target and exposes bpm state", () => {
    const { container } = render(<VitalsCard bpm={72} defaultRunning={false} />)
    const root = container.querySelector('[data-slot="vitals-card"]')
    expect(root?.getAttribute("data-bpm")).toBe("72")
    expect(root?.getAttribute("data-in-range")).toBe("true")
    const toggle = screen.getByRole("button", { name: "Resume monitoring" })
    expect(toggle.className).toContain("min-h-11")
    expect(toggle.className).toContain("min-w-11")
    expect(toggle.className).toContain("active:scale-[0.98]")
    expect(toggle.className).toContain("ease-[var(--ease-snappy)]")
    const bpmCell = container.querySelector('[data-vitals-cell="bpm"]')
    expect(bpmCell?.querySelector("span")?.className).toContain("s02-item-in")
  })

  it("hands the living example over when monitoring is paused", () => {
    const { container } = render(<Example />)
    const root = container.querySelector("[data-autoplay]")
    expect(root).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Pause monitoring" }))
    expect(root?.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByRole("button", { name: "Resume monitoring" })).toBeTruthy()
  })

  it("flags an elevated rate", () => {
    render(<VitalsCard bpm={128} defaultRunning={false} />)
    expect(screen.getByText("ELEVATED")).toBeTruthy()
  })
})
