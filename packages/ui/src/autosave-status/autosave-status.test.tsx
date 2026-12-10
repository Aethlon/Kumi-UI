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
