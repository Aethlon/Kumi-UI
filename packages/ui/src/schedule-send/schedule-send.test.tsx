import { fireEvent, render, screen } from "@testing-library/react"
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
})
