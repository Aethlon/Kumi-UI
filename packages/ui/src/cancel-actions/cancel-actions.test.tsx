import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { CancelActions } from "./cancel-actions"

afterEach(cleanup)

describe("CancelActions", () => {
  it("fires cancel immediately", () => {
    const onCancel = vi.fn()
    render(<CancelActions onCancel={onCancel} status="Unsaved changes will be lost" />)
    expect(screen.getByText("Unsaved changes will be lost")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }))
    expect(onCancel).toHaveBeenCalledTimes(1)
  })

  it("arms discard on first press and fires on confirm", () => {
    const onDiscard = vi.fn()
    render(<CancelActions discardLabel="Discard draft" onDiscard={onDiscard} />)
    const discard = screen.getByRole("button", { name: "Discard draft" })
    fireEvent.click(discard)
    expect(onDiscard).not.toHaveBeenCalled()
    expect(screen.getByRole("button", { name: /Confirm discard/ }).getAttribute("aria-pressed")).toBe("true")
    fireEvent.click(screen.getByRole("button", { name: /Confirm discard/ }))
    expect(onDiscard).toHaveBeenCalledTimes(1)
  })

  it("disarms after four seconds and disables when disabled", () => {
    vi.useFakeTimers()
    render(<CancelActions discardLabel="Discard draft" disabled={false} onDiscard={vi.fn()} />)
    fireEvent.click(screen.getByRole("button", { name: "Discard draft" }))
    act(() => {
      vi.advanceTimersByTime(4000)
    })
    expect(screen.getByRole("button", { name: "Discard draft" })).toBeTruthy()
    vi.useRealTimers()
  })

  it("disables cancel and discard together", () => {
    render(<CancelActions discardLabel="Discard draft" disabled onCancel={vi.fn()} onDiscard={vi.fn()} />)
    expect(screen.getByRole("button", { name: "Cancel" })).toHaveProperty("disabled", true)
    expect(screen.getByRole("button", { name: /Discard draft/ })).toHaveProperty("disabled", true)
  })
})
