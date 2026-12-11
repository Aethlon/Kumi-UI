import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ConversationSettings } from "./conversation-settings"
import { conversationSettingsVariants } from "./conversation-settings.variants"
import Example from "./examples/conversation-settings"

afterEach(cleanup)

describe("ConversationSettings", () => {
  it("renders labelled switches and two selects", () => {
    render(<ConversationSettings />)
    expect(screen.getByRole("switch", { name: "Pin to top" }).getAttribute("aria-checked")).toBe("false")
    expect(screen.getByRole("switch", { name: "Starred" }).getAttribute("aria-checked")).toBe("false")
    expect(screen.getByRole("switch", { name: "Mute notifications" }).getAttribute("aria-checked")).toBe("false")
    expect(screen.getByRole("switch", { name: "Archived" }).getAttribute("aria-checked")).toBe("false")
    expect(screen.getByRole("combobox", { name: "Visibility" })).toBeTruthy()
    expect(screen.getByRole("combobox", { name: "Message retention" })).toBeTruthy()
  })

  it("toggles pin while uncontrolled", () => {
    render(<ConversationSettings />)
    const control = screen.getByRole("switch", { name: "Pin to top" })
    fireEvent.click(control)
    expect(control.getAttribute("aria-checked")).toBe("true")
  })

  it("reports visibility changes from the select", async () => {
    const onVisibilityChange = vi.fn()
    render(<ConversationSettings onVisibilityChange={onVisibilityChange} />)
    fireEvent.click(screen.getByRole("combobox", { name: "Visibility" }))
    const option = await screen.findByRole("option", { name: "Public" })
    fireEvent.pointerDown(option)
    fireEvent.pointerUp(option)
    fireEvent.click(option)
    expect(onVisibilityChange).toHaveBeenCalledWith("public")
  })

  it("reports retention changes from the select", async () => {
    const onRetentionChange = vi.fn()
    render(<ConversationSettings onRetentionChange={onRetentionChange} />)
    fireEvent.click(screen.getByRole("combobox", { name: "Message retention" }))
    const option = await screen.findByRole("option", { name: "30 days" })
    fireEvent.pointerDown(option)
    fireEvent.pointerUp(option)
    fireEvent.click(option)
    expect(onRetentionChange).toHaveBeenCalledWith("30days")
  })

  it("exposes token-only variants", () => {
    expect(conversationSettingsVariants({ variant: "plain" })).toContain("bg-transparent")
  })
})

describe("ConversationSettings summary", () => {
  it("prints the visibility and retention summary with a state dot", () => {
    const { container } = render(<ConversationSettings />)
    expect(screen.getByText(/private · Forever/)).toBeTruthy()
    const summary = container.querySelector('[data-slot="conversation-settings"]')
    expect(summary?.textContent).toContain("private")
    const dot = summary?.querySelector("span[aria-hidden].rounded-full")
    expect(dot?.className).toContain("bg-muted-foreground/50")
  })

  it("gives setting rows a 44px minimum height and a hover tint", () => {
    const { container } = render(<ConversationSettings />)
    const row = container.querySelector('[data-slot="conversation-settings-row"]')
    expect(row?.className).toContain("min-h-11")
    expect(row?.className).toContain("hover:bg-muted/40")
    expect(row?.className).toContain("focus-within:bg-muted/40")
  })
})

describe("ConversationSettingsExample", () => {
  it("reflects pin state in the panel", () => {
    render(<Example />)
    const control = screen.getByRole("switch", { name: "Pin to top" })
    fireEvent.click(control)
    expect(control.getAttribute("aria-checked")).toBe("true")
  })
})
