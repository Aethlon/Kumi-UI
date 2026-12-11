import * as React from "react"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import Example from "./examples/waveform-editor"
import { WaveformEditor } from "./waveform-editor"

afterEach(cleanup)

const DATA = [
  0.02, 0.05, 0.4, 0.7, 0.9, 0.6, 0.45, 0.8, 0.3, 0.55, 0.75, 0.4, 0.65, 0.5,
  0.85, 0.35, 0.6, 0.45, 0.7, 0.05, 0.03,
]

function readout() {
  return document.querySelector('[data-slot="waveform-editor-readout"]')?.textContent ?? ""
}

describe("WaveformEditor", () => {
  it("renders one bar per amplitude value with in/out readouts", () => {
    const { container } = render(
      <WaveformEditor data={DATA} duration={10.5} defaultSelection={{ start: 2, end: 5 }} />,
    )

    expect(container.querySelector('[data-slot="waveform-editor"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="waveform-editor-bar"]')).toHaveLength(DATA.length)
    const firstBar = container.querySelector('[data-slot="waveform-editor-bar"]')
    expect(firstBar?.className).toContain("s02-overlay-in")
    const lastBar = container.querySelectorAll('[data-slot="waveform-editor-bar"]')[DATA.length - 1]
    expect(Number((lastBar as HTMLElement).style.animationDelay.replace("ms", ""))).toBeLessThanOrEqual(240)
    expect(screen.getByRole("button", { name: "Nudge out point later" }).className).toContain(
      "min-h-11",
    )
    expect(readout()).toContain("IN 00:02.0")
    expect(readout()).toContain("OUT 00:05.0")
    expect(readout()).toContain("00:03.0")
    expect(screen.getByText("SELECTED")).toBeTruthy()
  })

  it("falls back to a generated clip when no data is given", () => {
    const { container } = render(<WaveformEditor />)
    expect(container.querySelectorAll('[data-slot="waveform-editor-bar"]').length).toBeGreaterThan(0)
    expect(screen.getByRole("button", { name: "Trim silent ends" })).toBeTruthy()
  })

  it("updates the selection through the keyboard nudge buttons", () => {
    render(
      <WaveformEditor
        data={DATA}
        duration={10.5}
        defaultSelection={{ start: 2, end: 5 }}
        nudgeStep={0.5}
      />,
    )

    fireEvent.click(screen.getByRole("button", { name: "Nudge out point later" }))
    expect(readout()).toContain("OUT 00:05.5")

    fireEvent.click(screen.getByRole("button", { name: "Nudge in point later" }))
    expect(readout()).toContain("IN 00:02.5")

    fireEvent.click(screen.getByRole("button", { name: "Nudge in point earlier" }))
    fireEvent.click(screen.getByRole("button", { name: "Nudge out point earlier" }))
    expect(readout()).toContain("IN 00:02.0")
    expect(readout()).toContain("OUT 00:05.0")
  })

  it("clears the selection via its button and disables the nudges", () => {
    render(<WaveformEditor data={DATA} duration={10.5} defaultSelection={{ start: 2, end: 5 }} />)

    fireEvent.click(screen.getByRole("button", { name: "Clear selection" }))

    expect(readout()).toContain("NO SELECTION")
    expect(screen.queryByText("SELECTED")).toBeNull()
    const nudge = screen.getByRole("button", { name: "Nudge in point later" }) as HTMLButtonElement
    expect(nudge.disabled).toBe(true)
  })

  it("trims silent ends and reports the action", () => {
    const onAction = vi.fn()
    render(
      <WaveformEditor
        data={[0.02, 0.04, 0.8, 0.9, 0.05]}
        duration={5}
        defaultSelection={{ start: 2, end: 4 }}
        onAction={onAction}
      />,
    )

    fireEvent.click(screen.getByRole("button", { name: "Trim silent ends" }))

    expect(onAction).toHaveBeenCalledTimes(1)
    expect(onAction.mock.calls[0]?.[0]).toBe("trim")
    expect(onAction.mock.calls[0]?.[2]).toEqual([0.8, 0.9])
    expect(screen.getByText("2 BARS")).toBeTruthy()
    expect(screen.getByText(/Trimmed silent ends/).className).toContain("s02-overlay-in")
    expect(readout()).toContain("IN 00:00.0")
    expect(readout()).toContain("OUT 00:02.0")
  })

  it("crops to the selection and delete-silence removes quiet bars", () => {
    const onAction = vi.fn()
    const { unmount } = render(
      <WaveformEditor
        data={DATA}
        duration={10.5}
        defaultSelection={{ start: 2, end: 5 }}
        onAction={onAction}
      />,
    )

    fireEvent.click(screen.getByRole("button", { name: "Crop to selection" }))
    expect(onAction.mock.calls.at(-1)?.[0]).toBe("crop")
    expect(screen.getByText("6 BARS")).toBeTruthy()
    unmount()

    render(<WaveformEditor data={[0.02, 0.8, 0.9, 0.04, 0.7]} duration={5} onAction={onAction} />)
    fireEvent.click(screen.getByRole("button", { name: "Delete silence" }))
    expect(onAction.mock.calls.at(-1)?.[0]).toBe("delete-silence")
    expect(onAction.mock.calls.at(-1)?.[2]).toEqual([0.8, 0.9, 0.7])
  })

  it("selects a region by dragging the pointer across the waveform", () => {
    const onSelectionChange = vi.fn()
    render(
      <WaveformEditor
        data={DATA}
        duration={10.5}
        onSelectionChange={onSelectionChange}
      />,
    )

    const surface = screen.getByLabelText(/Drag to select a region/)
    vi.spyOn(surface, "getBoundingClientRect").mockReturnValue({
      width: 100,
      height: 80,
      left: 0,
      top: 0,
      right: 100,
      bottom: 80,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    } as DOMRect)

    fireEvent.pointerDown(surface, { clientX: 10, pointerId: 1 })
    fireEvent.pointerMove(surface, { clientX: 60, pointerId: 1 })
    fireEvent.pointerUp(surface, { clientX: 60, pointerId: 1 })

    expect(readout()).toContain("IN 00:01.0")
    expect(readout()).toContain("OUT 00:06.5")
    expect(onSelectionChange).toHaveBeenCalled()
  })

  it("toggles zoom with the switch and exposes the zoom slider", () => {
    const { container } = render(<WaveformEditor data={DATA} duration={10.5} />)

    const toggle = screen.getByRole("switch", { name: "Zoom waveform" })
    expect(toggle.getAttribute("aria-checked")).toBe("false")
    // jsdom never measures the slider track, so Base UI keeps the thumb
    // visibility-hidden and it drops out of role queries; assert the
    // labelled range input directly instead.
    const range = container.querySelector('[data-slot="slider-thumb"] input[type="range"]')
    expect(range).toBeTruthy()
    const labelId = range?.getAttribute("aria-labelledby")
    expect(labelId ? document.getElementById(labelId)?.textContent : "").toBe("Zoom level")

    fireEvent.click(toggle)

    expect(toggle.getAttribute("aria-checked")).toBe("true")
    const track = container.querySelector('[data-slot="waveform-editor-track"]') as HTMLElement
    expect(track.style.minWidth).toBe("175%")
  })

  it("disables every control when disabled", () => {
    render(<WaveformEditor data={DATA} duration={10.5} disabled />)

    expect((screen.getByRole("button", { name: "Trim silent ends" }) as HTMLButtonElement).disabled).toBe(true)
    expect((screen.getByRole("button", { name: "Crop to selection" }) as HTMLButtonElement).disabled).toBe(true)
    expect(screen.getByRole("switch", { name: "Zoom waveform" }).getAttribute("aria-checked")).toBe("false")
    expect(
      (screen.getByRole("button", { name: "Nudge out point later" }) as HTMLButtonElement).disabled,
    ).toBe(true)
  })

  it("renders the canonical interactive example in the reduced-motion static state", () => {
    const { container } = render(<Example />)
    expect(container.querySelectorAll('[data-slot="waveform-editor"]').length).toBe(2)
    expect(screen.getAllByRole("button", { name: "Crop to selection" }).length).toBeGreaterThan(0)
    const shell = container.querySelector("[data-autoplay]") as HTMLElement
    expect(shell.getAttribute("data-autoplay")).toBe("static")

    fireEvent.pointerDown(shell)
    expect(shell.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
