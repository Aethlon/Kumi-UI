import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { MicButtonPress } from "./mic-button-press"
import Example from "./examples/mic-button-press"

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
    const pressed = screen.getByRole("button", { name: /Recording, release to stop/ })
    expect(pressed.getAttribute("aria-pressed")).toBe("true")
    expect(pressed.className).toContain("scale-[0.98]")
    expect(pressed.className).toContain("max-sm:size-11")
    act(() => {
      vi.advanceTimersByTime(2000)
    })
    const timer = screen.getByRole("timer")
    expect(timer.textContent).toBe("00:02")
    expect(timer.className).toContain("s02-pop-in")
    expect(document.querySelector(".s02-breathe")).toBeTruthy()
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

  it("living example marks its autoplay state and hands over on interaction", () => {
    render(<Example />)
    const root = document.querySelector("[data-autoplay]") as HTMLElement
    expect(root.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(root)
    expect(root.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
