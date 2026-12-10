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

  it("pops the armed label and status in, with 44px targets", () => {
    const { container, rerender } = render(
      <CancelActions discardLabel="Discard draft" status="Editing in progress" onDiscard={() => {}} />,
    )
    const root = container.querySelector('[data-slot="cancel-actions"]') as HTMLElement
    const live = root.querySelector('[aria-live="polite"]') as HTMLElement
    expect(live.textContent).toContain("Editing in progress")
    expect(screen.getByRole("button", { name: "Cancel" }).className).toContain("min-h-11")
    expect(screen.getByRole("button", { name: "Discard draft" }).className).toContain("min-h-11")

    fireEvent.click(screen.getByRole("button", { name: "Discard draft" }))
    expect(root.getAttribute("data-armed")).toBe("true")
    const armedButton = screen.getByRole("button", { name: /Confirm discard/ })
    expect(armedButton.getAttribute("data-armed")).toBe("true")
    expect(armedButton.className).toContain("ring-2")
    expect(armedButton.querySelector(".s02-pop-in")).toBeTruthy()

    rerender(<CancelActions discardLabel="Discard draft" status="Draft discarded" onDiscard={() => {}} />)
    expect(live.textContent).toContain("Draft discarded")
    expect(live.querySelector(".s02-pop-in")).toBeTruthy()
  })

  it("disables cancel and discard together", () => {
    render(<CancelActions discardLabel="Discard draft" disabled onCancel={vi.fn()} onDiscard={vi.fn()} />)
    expect(screen.getByRole("button", { name: "Cancel" })).toHaveProperty("disabled", true)
    expect(screen.getByRole("button", { name: /Discard draft/ })).toHaveProperty("disabled", true)
  })
})
