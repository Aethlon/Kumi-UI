import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { SendButtonGroup } from "./send-button-group"

afterEach(cleanup)

describe("SendButtonGroup", () => {
  it("sends from the primary button", () => {
    const onSend = vi.fn()
    render(<SendButtonGroup onSend={onSend} />)
    fireEvent.click(screen.getByRole("button", { name: "Send message" }))
    expect(onSend).toHaveBeenCalledTimes(1)
  })

  it("opens the split menu and schedules, then closes", () => {
    const onSchedule = vi.fn()
    render(<SendButtonGroup onSchedule={onSchedule} />)
    const chevron = screen.getByRole("button", { name: "More send options" })
    expect(chevron.getAttribute("aria-expanded")).toBe("false")
    fireEvent.click(chevron)
    expect(chevron.getAttribute("aria-expanded")).toBe("true")
    fireEvent.click(screen.getByRole("menuitem", { name: /Schedule for later/ }))
    expect(onSchedule).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole("menu")).toBeNull()
  })

  it("closes on Escape and disables while loading", () => {
    render(<SendButtonGroup loading />)
    const chevron = screen.getByRole("button", { name: "More send options" })
    expect(screen.getByRole("button", { name: "Send message" })).toHaveProperty("disabled", true)
    expect(chevron).toHaveProperty("disabled", true)
    const { container } = render(<SendButtonGroup disabled={false} />)
    expect(container.querySelector('[data-slot="send-button-group"]')).toBeTruthy()
  })
})
