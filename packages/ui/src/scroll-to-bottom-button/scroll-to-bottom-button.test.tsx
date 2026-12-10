import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ScrollToBottomButton } from "./scroll-to-bottom-button"

describe("ScrollToBottomButton", () => {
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
})
