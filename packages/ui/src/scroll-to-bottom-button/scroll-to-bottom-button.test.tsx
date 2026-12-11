import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ScrollToBottomButton } from "./scroll-to-bottom-button"
import Example from "./examples/scroll-to-bottom-button"

describe("ScrollToBottomButton", () => {
  afterEach(() => {
    vi.useRealTimers()
  })
  it("renders with an unread badge and reports clicks", () => {
    const onScrollToBottom = vi.fn()
    render(<ScrollToBottomButton unreadCount={3} onScrollToBottom={onScrollToBottom} />)

    expect(screen.getByText("3")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /scroll to bottom, 3 unread/i }))
    expect(onScrollToBottom).toHaveBeenCalledTimes(1)
  })

  it("caps the badge at 99+ and omits it at zero", () => {
    const { rerender } = render(<ScrollToBottomButton unreadCount={140} />)
    expect(screen.getByText("99+")).toBeTruthy()

    rerender(<ScrollToBottomButton unreadCount={0} />)
    expect(screen.queryByText("99+")).toBeNull()
    expect(screen.getByRole("button", { name: "Scroll to bottom" })).toBeTruthy()
  })

  it("renders nothing when hidden and respects disabled", () => {
    const onScrollToBottom = vi.fn()
    const { rerender } = render(<ScrollToBottomButton visible={false} unreadCount={5} />)
    expect(screen.queryByRole("button")).toBeNull()

    rerender(<ScrollToBottomButton disabled onScrollToBottom={onScrollToBottom} />)
    fireEvent.click(screen.getByRole("button", { name: /scroll to bottom/i }))
    expect(onScrollToBottom).not.toHaveBeenCalled()
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<ScrollToBottomButton />)
    expect(container.querySelector('[data-slot="scroll-to-bottom-button"]')).toBeTruthy()
  })

  it("shows the open pop state and a keyed unread badge pop", () => {
    const { container, rerender } = render(<ScrollToBottomButton unreadCount={3} />)
    const button = container.querySelector('[data-slot="scroll-to-bottom-button"]') as HTMLElement
    expect(button.getAttribute("data-open")).toBe("true")
    expect(button.className).toContain("data-open:s02-pop-in")
    expect(button.className).toContain("data-closed:s02-pop-out")
    expect(button.className).toContain("active:scale-[0.98]")
    const badge = container.querySelector('[data-slot="scroll-to-bottom-unread"]')
    expect(badge?.className).toContain("s02-check-pop")
    expect(badge?.textContent).toBe("3")
    rerender(<ScrollToBottomButton unreadCount={4} />)
    expect(container.querySelector('[data-slot="scroll-to-bottom-unread"]')?.textContent).toBe("4")
  })

  it("stays mounted through its exit, then unmounts; re-showing cancels the exit", () => {
    vi.useFakeTimers()
    const { container, rerender } = render(<ScrollToBottomButton unreadCount={2} />)
    rerender(<ScrollToBottomButton visible={false} unreadCount={2} />)
    const exiting = container.querySelector('[data-slot="scroll-to-bottom-button"]') as HTMLElement
    expect(exiting).toBeTruthy()
    expect(exiting.getAttribute("data-closed")).toBe("true")
    expect(exiting.hasAttribute("disabled")).toBe(true)

    // Re-show mid-exit: the pending unmount is cancelled cleanly.
    rerender(<ScrollToBottomButton unreadCount={2} />)
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(container.querySelector('[data-slot="scroll-to-bottom-button"]')).toBeTruthy()
    expect(
      container
        .querySelector('[data-slot="scroll-to-bottom-button"]')
        ?.getAttribute("data-open")
    ).toBe("true")

    rerender(<ScrollToBottomButton visible={false} unreadCount={2} />)
    act(() => {
      vi.advanceTimersByTime(320)
    })
    expect(container.querySelector('[data-slot="scroll-to-bottom-button"]')).toBeNull()
  })

  it("an initially hidden button never mounts", () => {
    const { container } = render(<ScrollToBottomButton visible={false} unreadCount={5} />)
    expect(container.querySelector('[data-slot="scroll-to-bottom-button"]')).toBeNull()
  })

  it("example stays static under reduced motion and exits on jump", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "static"
    )
    expect(screen.getByText("3")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /scroll to bottom, 3 unread/i }))
    expect(screen.getByText(/AT BOTTOM · 0 UNREAD/i)).toBeTruthy()
    // During the staged exit the button is present but closed and disabled.
    const exiting = container.querySelector('[data-slot="scroll-to-bottom-button"]')
    expect(exiting?.getAttribute("data-closed")).toBe("true")
  })
})
