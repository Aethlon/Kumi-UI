import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { DraftStatus } from "./draft-status"

afterEach(cleanup)

describe("DraftStatus", () => {
  it("shows the idle copy and fires Save now", () => {
    const onSave = vi.fn()
    render(<DraftStatus state="idle" onSave={onSave} />)
    fireEvent.click(screen.getByRole("button", { name: "Save draft now" }))
    expect(onSave).toHaveBeenCalledTimes(1)
    expect(screen.getByRole("status").getAttribute("aria-label")).toBe("Draft")
  })

  it("announces saving with a spinner and no actions", () => {
    render(<DraftStatus state="saving" />)
    expect(screen.getByText("Saving…")).toBeTruthy()
    expect(screen.getByRole("status", { name: "Loading" })).toBeTruthy()
    expect(screen.queryByRole("button")).toBeNull()
  })

  it("shows the saved timestamp in dotmatrix and a retry on error", () => {
    const onRetry = vi.fn()
    const { rerender } = render(<DraftStatus state="saved" savedAt="09:41:12" />)
    expect(screen.getByText("09:41:12")).toBeTruthy()
    expect(screen.getByRole("status").getAttribute("aria-label")).toBe("Draft saved at 09:41:12")
    rerender(<DraftStatus state="error" onRetry={onRetry} />)
    expect(screen.getByText("Save failed")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Retry saving draft" }))
    expect(onRetry).toHaveBeenCalledTimes(1)
  })

  it("exposes its lifecycle on data-state", () => {
    const { container, rerender } = render(<DraftStatus state="idle" />)
    const root = () => container.querySelector('[data-slot="draft-status"]')
    expect(root()?.getAttribute("data-state")).toBe("idle")
    rerender(<DraftStatus state="saving" />)
    expect(root()?.getAttribute("data-state")).toBe("saving")
    rerender(<DraftStatus state="error" onRetry={() => {}} />)
    expect(root()?.getAttribute("data-state")).toBe("error")
    expect(container.querySelector(".bg-rx-rose")).toBeTruthy()
  })
})
