import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { presetDate, ScheduleSend } from "./schedule-send"
import Example from "./examples/schedule-send"

describe("schedule-send", () => {
  it("renders the example trigger", () => {
    render(<Example />)
    expect(screen.getByRole("button", { name: /Schedule send: Send now/ })).toBeTruthy()
  })

  it("computes 9 AM presets", () => {
    const from = new Date("2026-12-10T15:00:00")
    const tomorrow = presetDate("tomorrow-9am", from)
    expect(tomorrow.getDate()).toBe(11)
    expect(tomorrow.getHours()).toBe(9)
    const monday = presetDate("monday-9am", from)
    expect(monday.getDay()).toBe(1)
    expect(monday.getHours()).toBe(9)
  })

  it("opens the popover and picks Tomorrow", async () => {
    const onChange = vi.fn()
    render(<ScheduleSend onChange={onChange} />)
    fireEvent.click(screen.getByRole("button", { name: /Schedule send/ }))
    const choice = await screen.findByRole("button", { name: /Tomorrow · 9:00 AM/ })
    fireEvent.click(choice)
    expect(onChange).toHaveBeenCalledWith(expect.any(Date), "tomorrow-9am")
    expect(screen.getByRole("button", { name: /Schedule send: .*9:00 AM/ })).toBeTruthy()
  })

  it("stages the preset list, pops the active check and keeps press feedback", async () => {
    render(<ScheduleSend />)
    fireEvent.click(screen.getByRole("button", { name: /Schedule send/ }))
    const presets = await screen.findByRole("group", { name: "Send time presets" })
    expect(presets.className).toContain("s02-list-in")
    const active = screen.getByRole("button", { name: /^Now/ })
    expect(active.getAttribute("aria-pressed")).toBe("true")
    expect(active.querySelector(".s02-check-pop")).toBeTruthy()
    expect(active.className).toContain("active:scale-[0.98]")
    expect(active.className).toContain("max-sm:min-h-11")
    expect(active.className).toContain("motion-reduce:transition-none")
    fireEvent.keyDown(presets, { key: "Escape" })
    await waitFor(() =>
      expect(screen.queryByRole("group", { name: "Send time presets" })).toBeNull(),
    )
  })

  it("living example is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    fireEvent.pointerDown(screen.getByRole("button", { name: /Schedule send/ }))
    expect(container.querySelector('[data-autoplay="handed-over"]')).toBeTruthy()
  })
})
