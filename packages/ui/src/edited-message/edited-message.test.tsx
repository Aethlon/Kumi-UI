import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { EditedMessage } from "./edited-message"

describe("EditedMessage", () => {
  it("renders body with (edited) label and dotmatrix time", () => {
    render(<EditedMessage sender="Mira" time="09:12">Final copy</EditedMessage>)
    expect(screen.getByText("Final copy")).toBeTruthy()
    expect(screen.getByText("(edited)")).toBeTruthy()
    expect(screen.getByText("09:12")).toBeTruthy()
  })
  it("toggles history and notifies", () => {
    const onShow = vi.fn()
    const { container } = render(<EditedMessage history={[{ text: "Old copy", time: "09:00" }]} onShowHistoryChange={onShow}>New copy</EditedMessage>)
    const region = () => container.querySelector('[data-slot="edited-message-history-region"]')
    expect(region()?.getAttribute("data-state")).toBe("closed")
    expect(region()?.className).toContain("[grid-template-rows:0fr]")
    expect(region()?.getAttribute("aria-hidden")).toBe("true")
    fireEvent.click(screen.getByRole("button", { name: /view history/i }))
    expect(screen.getByText("Old copy")).toBeTruthy()
    expect(region()?.getAttribute("data-state")).toBe("open")
    expect(region()?.className).toContain("[grid-template-rows:1fr]")
    expect(onShow).toHaveBeenCalledWith(true)
    fireEvent.click(screen.getByRole("button", { name: /hide history/i }))
    expect(region()?.getAttribute("data-state")).toBe("closed")
    expect(region()?.className).toContain("[grid-template-rows:0fr]")
  })
  it("renders no history toggle without history", () => {
    render(<EditedMessage>Only current</EditedMessage>)
    expect(screen.queryByRole("button")).toBeNull()
  })
})

describe("EditedMessage long press toggle", () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.clearAllMocks()
  })

  it("toggles history at the threshold and swallows the following click", () => {
    vi.useFakeTimers()
    const onShow = vi.fn()
    render(
      <EditedMessage history={[{ text: "Old copy", time: "09:00" }]} onShowHistoryChange={onShow}>
        New copy
      </EditedMessage>
    )
    const toggle = screen.getByRole("button", { name: /view history/i })
    fireEvent.pointerDown(toggle, { clientX: 0, clientY: 0, button: 0 })
    expect(toggle.getAttribute("data-pressing")).toBe("true")
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(screen.getByText("Old copy")).toBeTruthy()
    expect(onShow).toHaveBeenCalledTimes(1)
    expect(onShow).toHaveBeenCalledWith(true)
    fireEvent.pointerUp(toggle)
    fireEvent.click(toggle)
    expect(screen.getByText("Old copy")).toBeTruthy()
    expect(onShow).toHaveBeenCalledTimes(1)
  })

  it("cancels on a 10px move and on Escape", () => {
    vi.useFakeTimers()
    const onShow = vi.fn()
    const { unmount } = render(
      <EditedMessage history={[{ text: "Old copy", time: "09:00" }]} onShowHistoryChange={onShow}>
        New copy
      </EditedMessage>
    )
    const toggle = screen.getByRole("button", { name: /view history/i })
    fireEvent.pointerDown(toggle, { clientX: 0, clientY: 0, button: 0 })
    fireEvent.pointerMove(toggle, { clientX: 10, clientY: 0 })
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(screen.getByRole("button", { name: /view history/i })).toBeTruthy()
    expect(onShow).not.toHaveBeenCalled()
    unmount()

    render(
      <EditedMessage history={[{ text: "Old copy", time: "09:00" }]} onShowHistoryChange={onShow}>
        New copy
      </EditedMessage>
    )
    const toggle2 = screen.getByRole("button", { name: /view history/i })
    fireEvent.pointerDown(toggle2, { clientX: 0, clientY: 0, button: 0 })
    fireEvent.keyDown(toggle2, { key: "Escape" })
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(screen.getByRole("button", { name: /view history/i })).toBeTruthy()
    expect(onShow).not.toHaveBeenCalled()
  })

  it("toggle carries press polish and history enters with the list stagger", () => {
    const { container } = render(
      <EditedMessage history={[{ text: "Old copy", time: "09:00" }]} defaultShowHistory>
        New copy
      </EditedMessage>
    )
    const toggle = screen.getByRole("button", { name: /hide history/i })
    expect(toggle.className).toContain("active:scale-[0.98]")
    expect(toggle.className).toContain("min-h-11")
    expect(
      container.querySelector('[data-slot="edited-message-history"]')?.className
    ).toContain("s02-list-in")
  })
})
