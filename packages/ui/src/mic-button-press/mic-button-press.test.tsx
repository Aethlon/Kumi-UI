import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { MicButtonPress } from "./mic-button-press"

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

describe("MicButtonPress", () => {
  it("records while held and reports the duration on release", () => {
    const onPressEnd = vi.fn()
    const onRecordingChange = vi.fn()
    render(<MicButtonPress onPressEnd={onPressEnd} onRecordingChange={onRecordingChange} />)
    const button = screen.getByRole("button", { name: "Hold to record" })
    expect(button.getAttribute("aria-pressed")).toBe("false")
    fireEvent.pointerDown(button)
    expect(screen.getByRole("button", { name: /Recording, release to stop/ }).getAttribute("aria-pressed")).toBe("true")
    act(() => {
      vi.advanceTimersByTime(2000)
    })
    expect(screen.getByRole("timer").textContent).toBe("00:02")
    fireEvent.pointerUp(button)
    expect(onPressEnd).toHaveBeenCalledWith(2)
    expect(onRecordingChange).toHaveBeenCalledWith(true)
    expect(onRecordingChange).toHaveBeenLastCalledWith(false)
    expect(screen.getByRole("button", { name: "Hold to record" })).toBeTruthy()
  })

  it("supports hold with the keyboard", () => {
    const onPressStart = vi.fn()
    render(<MicButtonPress onPressStart={onPressStart} />)
    const button = screen.getByRole("button", { name: "Hold to record" })
    fireEvent.keyDown(button, { key: " " })
    expect(onPressStart).toHaveBeenCalledTimes(1)
    fireEvent.keyUp(button, { key: " " })
    expect(screen.getByRole("button", { name: "Hold to record" })).toBeTruthy()
  })

  it("does not start when disabled", () => {
    const onPressStart = vi.fn()
    render(<MicButtonPress disabled onPressStart={onPressStart} />)
    const button = screen.getByRole("button", { name: "Hold to record" })
    expect(button).toHaveProperty("disabled", true)
    fireEvent.pointerDown(button)
    expect(onPressStart).not.toHaveBeenCalled()
  })
})
