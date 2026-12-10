import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { AutosaveStatus } from "./autosave-status"

afterEach(cleanup)

describe("AutosaveStatus", () => {
  it("shows the autosaved timestamp and cadence in dotmatrix", () => {
    render(<AutosaveStatus state="saved" savedAt="12:03:441" intervalLabel="every 30s" />)
    expect(screen.getByText("Autosaved")).toBeTruthy()
    expect(screen.getByText("12:03:441")).toBeTruthy()
    expect(screen.getByText("every 30s")).toBeTruthy()
    expect(screen.getByRole("status").getAttribute("aria-label")).toBe("Autosaved at 12:03:441")
  })

  it("announces dirty and saving states", () => {
    const { rerender } = render(<AutosaveStatus state="dirty" />)
    expect(screen.getByText("Unsaved changes")).toBeTruthy()
    rerender(<AutosaveStatus state="saving" />)
    expect(screen.getByText("Autosaving…")).toBeTruthy()
    expect(screen.getByRole("status", { name: "Loading" })).toBeTruthy()
  })

  it("pops the indicator in on state change and keeps Retry a 44px target", () => {
    const { container, rerender } = render(<AutosaveStatus state="idle" />)
    const root = container.querySelector('[data-slot="autosave-status"]') as HTMLElement
    expect(root.getAttribute("data-state")).toBe("idle")
    expect(root.getAttribute("aria-atomic")).toBe("true")
    expect(root.querySelector(".s02-pop-in")).toBeTruthy()

    rerender(<AutosaveStatus state="saved" savedAt="09:41:07" />)
    expect(root.getAttribute("data-state")).toBe("saved")
    expect(root.querySelector(".s02-pop-in")).toBeTruthy()
    expect(screen.getByText("Autosaved")).toBeTruthy()

    rerender(<AutosaveStatus state="error" onRetry={() => {}} />)
    expect(screen.getByRole("button", { name: "Retry autosave now" }).className).toContain("min-h-11")
    // Colour lives on the dot/check, never on the status words.
    expect(screen.getByText("Autosave failed").className).not.toContain("text-rx-rose")
  })

  it("offers retry on error and offline", () => {
    const onRetry = vi.fn()
    const { rerender } = render(<AutosaveStatus state="error" onRetry={onRetry} />)
    fireEvent.click(screen.getByRole("button", { name: "Retry autosave now" }))
    expect(onRetry).toHaveBeenCalledTimes(1)
    rerender(<AutosaveStatus state="offline" />)
    expect(screen.getByText("Offline")).toBeTruthy()
    expect(screen.queryByRole("button")).toBeNull()
  })
})
