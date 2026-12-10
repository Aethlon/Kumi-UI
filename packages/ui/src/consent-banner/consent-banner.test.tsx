import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ConsentBanner } from "./consent-banner"
import type { ConsentCategory } from "./consent-banner.types"
import Example from "./examples/consent-banner"

/** Override the suite's reduced-motion stub for the exit-animation path. */
function stubReducedMotion(matches: boolean) {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: query.includes("prefers-reduced-motion") ? matches : false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(() => false),
  }))
}

afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

describe("ConsentBanner", () => {
  it("renders granular toggles with Essential locked on", () => {
    const { container } = render(<ConsentBanner />)
    expect(container.querySelector('[data-slot="consent-banner"]')).toBeTruthy()
    expect(screen.getByText("Your privacy choices")).toBeTruthy()

    const essential = screen.getByRole("switch", { name: /Essential/ })
    expect(essential.getAttribute("aria-checked")).toBe("true")
    expect(
      (essential as HTMLButtonElement).disabled ||
        essential.getAttribute("data-disabled") === "true" ||
        essential.getAttribute("aria-disabled") === "true",
    ).toBeTruthy()
    expect(screen.getByText(/Always on/)).toBeTruthy()

    for (const name of [/Analytics/, /Functional/, /Marketing/]) {
      expect(screen.getByRole("switch", { name }).getAttribute("aria-checked")).toBe("false")
    }
  })

  it("saves the toggled granular choices, forcing locked categories on", () => {
    const onSavePreferences = vi.fn()
    render(<ConsentBanner onSavePreferences={onSavePreferences} />)

    fireEvent.click(screen.getByRole("switch", { name: /Analytics/ }))
    fireEvent.click(screen.getByRole("switch", { name: /Marketing/ }))
    fireEvent.click(screen.getByRole("button", { name: "Save preferences" }))

    expect(onSavePreferences).toHaveBeenCalledWith({
      essential: true,
      analytics: true,
      functional: false,
      marketing: true,
    })
    expect(screen.queryByText("Your privacy choices")).toBeNull()
  })

  it("accepts all categories and reports every key true", () => {
    const onAcceptAll = vi.fn()
    render(<ConsentBanner onAcceptAll={onAcceptAll} />)
    fireEvent.click(screen.getByRole("button", { name: "Accept all" }))
    expect(onAcceptAll).toHaveBeenCalledWith({
      essential: true,
      analytics: true,
      functional: true,
      marketing: true,
    })
    expect(screen.queryByText("Your privacy choices")).toBeNull()
  })

  it("renders custom categories with their defaults", () => {
    const categories: ConsentCategory[] = [
      { id: "necessary", title: "Necessary", defaultChecked: true, locked: true },
      { id: "media", title: "Embedded media", description: "Videos and maps.", defaultChecked: true },
      { id: "ads", title: "Advertising" },
    ]
    const onSavePreferences = vi.fn()
    render(<ConsentBanner categories={categories} onSavePreferences={onSavePreferences} />)

    expect(screen.getByRole("switch", { name: /Necessary/ }).getAttribute("aria-checked")).toBe("true")
    expect(screen.getByRole("switch", { name: /Embedded media/ }).getAttribute("aria-checked")).toBe("true")
    expect(screen.getByText("Videos and maps.")).toBeTruthy()
    expect(screen.getByRole("switch", { name: /Advertising/ }).getAttribute("aria-checked")).toBe("false")

    fireEvent.click(screen.getByRole("button", { name: "Save preferences" }))
    expect(onSavePreferences).toHaveBeenCalledWith({
      necessary: true,
      media: true,
      ads: false,
    })
  })

  it("honours controlled open=false", () => {
    const { container } = render(<ConsentBanner open={false} />)
    expect(container.querySelector('[data-slot="consent-banner"]')).toBeNull()
  })

  it("keeps the card mounted through its exit tween, then unmounts", () => {
    stubReducedMotion(false)
    vi.useFakeTimers()
    const onOpenChange = vi.fn()
    const { container } = render(<ConsentBanner onOpenChange={onOpenChange} />)

    fireEvent.click(screen.getByRole("button", { name: "Accept all" }))
    expect(onOpenChange).toHaveBeenCalledWith(false)
    expect(container.querySelector('[data-slot="consent-banner"]')?.hasAttribute("data-closed")).toBe(true)

    act(() => {
      vi.advanceTimersByTime(400)
    })
    expect(container.querySelector('[data-slot="consent-banner"]')).toBeNull()
  })

  it("grows its choice targets to 44px", () => {
    render(<ConsentBanner />)
    expect(screen.getByRole("button", { name: "Accept all" }).className).toContain("min-h-11")
    expect(screen.getByRole("button", { name: "Save preferences" }).className).toContain("min-h-11")
  })

  it("records toggled choices and resets in the example", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("switch", { name: /Analytics/ }))
    fireEvent.click(screen.getByRole("button", { name: "Save preferences" }))
    expect(screen.getByText(/Saved · Essential on · Analytics on · Functional off · Marketing off/)).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Reset consent" }))
    expect(screen.getByText("Your privacy choices")).toBeTruthy()
    expect(screen.getByRole("switch", { name: /Analytics/ }).getAttribute("aria-checked")).toBe("false")
  })
})
