import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { VitalsCard } from "./vitals-card"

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

  it("flags an elevated rate", () => {
    render(<VitalsCard bpm={128} defaultRunning={false} />)
    expect(screen.getByText("ELEVATED")).toBeTruthy()
  })
})
