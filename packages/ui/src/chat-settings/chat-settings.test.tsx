import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ChatSettings } from "./chat-settings"
import { chatSettingsRowVariants, chatSettingsVariants } from "./chat-settings.variants"
import Example from "./examples/chat-settings"

afterEach(cleanup)

describe("ChatSettings", () => {
  it("renders labelled switches with sensible defaults", () => {
    render(<ChatSettings />)
    expect(screen.getByRole("switch", { name: "Notifications" }).getAttribute("aria-checked")).toBe("true")
    expect(screen.getByRole("switch", { name: "Sound" }).getAttribute("aria-checked")).toBe("true")
    expect(screen.getByRole("switch", { name: "Enter to send" }).getAttribute("aria-checked")).toBe("true")
    expect(screen.getByRole("switch", { name: "Link previews" }).getAttribute("aria-checked")).toBe("false")
    expect(screen.getByRole("combobox", { name: "Message density" })).toBeTruthy()
  })

  it("toggles an uncontrolled switch", () => {
    render(<ChatSettings />)
    const control = screen.getByRole("switch", { name: "Notifications" })
    fireEvent.click(control)
    expect(control.getAttribute("aria-checked")).toBe("false")
  })

  it("reports controlled changes without owning the value", () => {
    const onChange = vi.fn()
    render(<ChatSettings notifications={false} onNotificationsChange={onChange} />)
    const control = screen.getByRole("switch", { name: "Notifications" })
    fireEvent.click(control)
    expect(onChange).toHaveBeenCalledWith(true)
    expect(control.getAttribute("aria-checked")).toBe("false")
  })

  it("changes density through the select", async () => {
    const onDensityChange = vi.fn()
    render(<ChatSettings onDensityChange={onDensityChange} />)
    fireEvent.click(screen.getByRole("combobox", { name: "Message density" }))
    const option = await screen.findByRole("option", { name: "Compact" })
    fireEvent.pointerDown(option)
    fireEvent.pointerUp(option)
    fireEvent.click(option)
    expect(onDensityChange).toHaveBeenCalledWith("compact")
  })

  it("exposes token-only variants", () => {
    expect(chatSettingsVariants({ variant: "plain" })).toContain("bg-transparent")
    expect(chatSettingsRowVariants({ size: "sm" })).toContain("border-border/35")
  })
})

describe("ChatSettingsExample", () => {
  it("reflects switch and density changes in the readout", async () => {
    render(<Example />)
    expect(screen.getByText(/Alerts on - comfortable/)).toBeTruthy()
    fireEvent.click(screen.getByRole("switch", { name: "Notifications" }))
    expect(screen.getByText(/Alerts off/)).toBeTruthy()
  })
})
