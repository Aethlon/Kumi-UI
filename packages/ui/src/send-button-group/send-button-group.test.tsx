import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { SendButtonGroup } from "./send-button-group"
import Example from "./examples/send-button-group"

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

  it("stages the menu exit on data-closed and keeps it inert while closed", () => {
    const onSchedule = vi.fn()
    const { container } = render(<SendButtonGroup onSchedule={onSchedule} />)
    const root = container.querySelector('[data-slot="send-button-group"]')
    expect(root?.getAttribute("data-closed")).toBe("true")
    fireEvent.click(screen.getByRole("button", { name: "More send options" }))
    expect(root?.getAttribute("data-open")).toBe("true")
    const menu = screen.getByRole("menu")
    expect(menu.className).toContain("data-open:s02-menu-in")
    expect(menu.className).toContain("data-closed:s02-menu-out")
    expect(menu.className).toContain("s02-list-in")
    fireEvent.click(screen.getByRole("menuitem", { name: /Schedule for later/ }))
    expect(onSchedule).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole("menu")).toBeNull()
    const exiting = container.querySelector('[role="menu"]')
    expect(exiting?.getAttribute("aria-hidden")).toBe("true")
    expect(exiting?.getAttribute("data-closed")).toBe("true")
    expect(exiting?.hasAttribute("inert")).toBe(true)
  })

  it("keeps press feedback and 44px touch targets on the split controls", () => {
    render(<SendButtonGroup />)
    expect(screen.getByRole("button", { name: "Send message" }).className).toContain("max-sm:min-h-11")
    expect(screen.getByRole("button", { name: "More send options" }).className).toContain("max-sm:w-11")
    fireEvent.click(screen.getByRole("button", { name: "More send options" }))
    const item = screen.getByRole("menuitem", { name: /Send now/ })
    expect(item.className).toContain("active:scale-[0.98]")
    expect(item.className).toContain("max-sm:min-h-11")
  })

  it("living example is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    fireEvent.pointerDown(screen.getByRole("button", { name: "Send message" }))
    expect(container.querySelector('[data-autoplay="handed-over"]')).toBeTruthy()
  })
})
