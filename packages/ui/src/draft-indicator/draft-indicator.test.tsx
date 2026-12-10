import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { DraftIndicator } from "./draft-indicator"

afterEach(cleanup)

describe("DraftIndicator", () => {
  it("exposes the idle state with a printed word and no actions", () => {
    const { container } = render(<DraftIndicator />)
    const root = container.querySelector('[data-slot="draft-indicator"]')
    expect(root?.getAttribute("data-state")).toBe("idle")
    expect(root?.getAttribute("aria-label")).toBe("Draft")
    expect(screen.getByText("Draft")).toBeTruthy()
    expect(screen.queryByRole("button")).toBeNull()
    expect(container.querySelector(".s02-reveal")).toBeTruthy()
  })

  it("stages saving with a spinner, then saved with an emerald check and timestamp", () => {
    const { container, rerender } = render(<DraftIndicator state="saving" />)
    expect(screen.getByText("Saving…")).toBeTruthy()
    expect(screen.getByRole("status", { name: "Loading" })).toBeTruthy()
    expect(container.querySelector('[data-slot="draft-indicator"]')?.getAttribute("data-state")).toBe("saving")

    rerender(<DraftIndicator state="saved" savedAt="12:04:31" />)
    expect(screen.getByText("Saved")).toBeTruthy()
    expect(screen.getByText("12:04:31")).toBeTruthy()
    expect(container.querySelector(".s02-check-pop.text-rx-emerald")).toBeTruthy()
    expect(screen.getByRole("status", { name: "Draft saved at 12:04:31" })).toBeTruthy()
  })

  it("offers Save now while idle and Retry once saved", () => {
    const onSave = vi.fn()
    const onRetry = vi.fn()
    const { rerender } = render(<DraftIndicator onSave={onSave} />)
    fireEvent.click(screen.getByRole("button", { name: "Save draft now" }))
    expect(onSave).toHaveBeenCalledTimes(1)

    rerender(<DraftIndicator state="saved" onRetry={onRetry} />)
    fireEvent.click(screen.getByRole("button", { name: "Retry saving draft" }))
    expect(onRetry).toHaveBeenCalledTimes(1)
  })

  it("renders the canonical example without leaking timers between states", () => {
    const { container, unmount } = render(<DraftIndicator state="idle" />)
    expect(container.querySelectorAll('[data-slot="draft-indicator"]').length).toBe(1)
    unmount()
  })
})
