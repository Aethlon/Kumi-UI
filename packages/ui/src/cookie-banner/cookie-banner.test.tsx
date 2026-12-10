import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CookieBanner } from "./cookie-banner"
import Example from "./examples/cookie-banner"

describe("CookieBanner", () => {
  it("renders the consent copy with Accept, Decline and Preferences actions", () => {
    const { container } = render(<CookieBanner />)
    expect(container.querySelector('[data-slot="cookie-banner"]')).toBeTruthy()
    expect(screen.getByText("We value your privacy")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Accept all" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Decline" })).toBeTruthy()
    const preferencesButton = screen.getByRole("button", { name: "Preferences" })
    expect(preferencesButton.getAttribute("aria-expanded")).toBe("false")
    expect(screen.queryByRole("switch", { name: /Analytics/ })).toBeNull()
  })

  it("accepts all, reports every category on and hides itself", () => {
    const onAccept = vi.fn()
    render(<CookieBanner onAccept={onAccept} />)
    fireEvent.click(screen.getByRole("button", { name: "Accept all" }))
    expect(onAccept).toHaveBeenCalledWith({
      essential: true,
      analytics: true,
      functional: true,
      marketing: true,
    })
    expect(screen.queryByText("We value your privacy")).toBeNull()
  })

  it("declines to essential-only, reports it and hides itself", () => {
    const onDecline = vi.fn()
    render(<CookieBanner onDecline={onDecline} />)
    fireEvent.click(screen.getByRole("button", { name: "Decline" }))
    expect(onDecline).toHaveBeenCalledWith({
      essential: true,
      analytics: false,
      functional: false,
      marketing: false,
    })
    expect(screen.queryByText("We value your privacy")).toBeNull()
  })

  it("expands granular preferences, locks Essential, and saves the toggles", () => {
    const onSavePreferences = vi.fn()
    render(<CookieBanner onSavePreferences={onSavePreferences} />)

    fireEvent.click(screen.getByRole("button", { name: "Preferences" }))
    expect(screen.getByRole("button", { name: "Preferences" }).getAttribute("aria-expanded")).toBe("true")

    const essential = screen.getByRole("switch", { name: /Essential/ })
    expect(essential.getAttribute("aria-checked")).toBe("true")
    expect(essential.hasAttribute("disabled") || essential.getAttribute("aria-disabled") === "true" || (essential as HTMLButtonElement).disabled).toBeTruthy()

    const analytics = screen.getByRole("switch", { name: /Analytics/ })
    expect(analytics.getAttribute("aria-checked")).toBe("false")
    fireEvent.click(analytics)
    expect(analytics.getAttribute("aria-checked")).toBe("true")

    fireEvent.click(screen.getByRole("button", { name: "Save preferences" }))
    expect(onSavePreferences).toHaveBeenCalledWith({
      essential: true,
      analytics: true,
      functional: false,
      marketing: false,
    })
    expect(screen.queryByText("We value your privacy")).toBeNull()
  })

  it("honours controlled open=false", () => {
    const { container } = render(<CookieBanner open={false} />)
    expect(container.querySelector('[data-slot="cookie-banner"]')).toBeNull()
  })

  it("records a choice and resets in the example", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Preferences" }))
    fireEvent.click(screen.getByRole("switch", { name: /Marketing/ }))
    fireEvent.click(screen.getByRole("button", { name: "Save preferences" }))
    expect(screen.getByText(/Saved · Analytics off · Functional off · Marketing on/)).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Reset consent" }))
    expect(screen.getByText("We value your privacy")).toBeTruthy()
    expect(screen.getByText(/Awaiting choice/)).toBeTruthy()
  })
})
