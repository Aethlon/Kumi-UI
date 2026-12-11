import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { NotificationSettings } from "./notification-settings"
import { notificationSettingsVariants } from "./notification-settings.variants"
import Example from "./examples/notification-settings"

afterEach(cleanup)

describe("NotificationSettings", () => {
  it("renders the level radiogroup and labelled toggles", () => {
    render(<NotificationSettings />)
    expect(screen.getByRole("radio", { name: "All messages" }).getAttribute("aria-checked")).toBe("true")
    expect(screen.getByRole("radio", { name: "Mentions only" }).getAttribute("aria-checked")).toBe("false")
    expect(screen.getByRole("switch", { name: "Sound" }).getAttribute("aria-checked")).toBe("true")
    expect(screen.getByRole("switch", { name: "Desktop notifications" }).getAttribute("aria-checked")).toBe("false")
  })

  it("switches level when a radio is clicked", () => {
    render(<NotificationSettings />)
    fireEvent.click(screen.getByRole("radio", { name: "Mentions only" }))
    expect(screen.getByRole("radio", { name: "Mentions only" }).getAttribute("aria-checked")).toBe("true")
    expect(screen.getByText("Only when you are mentioned")).toBeTruthy()
  })

  it("disables toggles while silent", () => {
    render(<NotificationSettings defaultLevel="none" />)
    const control = screen.getByRole("switch", { name: "Sound" })
    expect(control.getAttribute("data-disabled")).not.toBeNull()
    expect(control.getAttribute("aria-checked")).toBe("true")
    fireEvent.click(control)
    expect(control.getAttribute("aria-checked")).toBe("true")
    fireEvent.click(screen.getByRole("radio", { name: "All messages" }))
    expect(screen.getByRole("switch", { name: "Sound" }).getAttribute("data-disabled")).toBeNull()
  })

  it("reports controlled level changes", () => {
    const onLevelChange = vi.fn()
    render(<NotificationSettings level="all" onLevelChange={onLevelChange} />)
    fireEvent.click(screen.getByRole("radio", { name: "Silent" }))
    expect(onLevelChange).toHaveBeenCalledWith("none")
    expect(screen.getByRole("radio", { name: "All messages" }).getAttribute("aria-checked")).toBe("true")
  })

  it("exposes token-only variants", () => {
    expect(notificationSettingsVariants({ variant: "plain" })).toContain("bg-transparent")
  })
})

describe("NotificationSettingsExample", () => {
  it("updates the readout when level changes", () => {
    render(<Example />)
    expect(screen.getByText(/Level mentions/)).toBeTruthy()
    fireEvent.click(screen.getByRole("radio", { name: "Silent" }))
    expect(screen.getByText(/Level none/)).toBeTruthy()
  })

  it("level buttons are 44px touch targets with press polish and selected state", () => {
    const { container } = render(<Example />)
    const mentions = screen.getByRole("radio", { name: "Mentions only" })
    expect(mentions.className).toContain("min-h-11")
    expect(mentions.className).toContain("active:scale-[0.98]")
    expect(mentions.getAttribute("data-selected")).toBe("true")
    expect(container.querySelector('[data-slot="notification-settings"]')?.getAttribute("data-level")).toBe(
      "mentions",
    )
    fireEvent.click(screen.getByRole("radio", { name: "Silent" }))
    expect(container.querySelector('[data-slot="notification-settings"]')?.getAttribute("data-level")).toBe("none")
    expect(container.querySelector('[data-slot="notification-settings"]')?.getAttribute("data-silenced")).toBe("true")
  })

  it("autoplay is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]") as Element
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
