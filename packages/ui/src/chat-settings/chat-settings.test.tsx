import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ChatSettings } from "./chat-settings"
import { chatSettingsRowVariants, chatSettingsVariants } from "./chat-settings.variants"
import Example from "./examples/chat-settings"

/* jsdom reports prefers-reduced-motion: reduce by default (tests/setup.ts),
   which parks every autoplay loop; this helper observes the motion-allowed
   states instead. */
function motionEnabled() {
  return vi.spyOn(window, "matchMedia").mockImplementation(
    (query: string) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(() => false),
      }) as unknown as MediaQueryList,
  )
}


afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.useRealTimers()
})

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

describe("ChatSettings density readout", () => {
  it("re-pops the readout when density changes", () => {
    const { container, rerender } = render(<ChatSettings density="comfortable" />)
    rerender(<ChatSettings density="compact" />)
    const pop = Array.from(container.querySelectorAll("span")).find((el) =>
      el.className.includes("s02-check-pop"),
    )
    expect(pop?.textContent).toContain("TIGHT ROWS")
  })
})

describe("ChatSettingsExample", () => {
  it("reflects switch and density changes in the readout", async () => {
    render(<Example />)
    expect(screen.getByText(/Alerts on - comfortable/)).toBeTruthy()
    fireEvent.click(screen.getByRole("switch", { name: "Notifications" }))
    expect(screen.getByText(/Alerts off/)).toBeTruthy()
  })

  it("turns alerts off as the loop steps and hands over on interaction", () => {
    motionEnabled()
    vi.useFakeTimers()
    const { container } = render(<Example />)
    expect(screen.getByText(/Alerts on - comfortable/)).toBeTruthy()

    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(screen.getByText(/Alerts off - comfortable/)).toBeTruthy()
    expect(screen.getByRole("switch", { name: "Notifications" }).getAttribute("aria-checked")).toBe("false")

    const host = container.querySelector("[data-autoplay]")
    fireEvent.pointerDown(host as Element)
    expect(host?.getAttribute("data-autoplay")).toBe("handed-over")
    vi.useRealTimers()
  })
})
