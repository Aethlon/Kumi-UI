import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { LoadMore } from "./load-more"

describe("LoadMore", () => {
  it("fires onLoadMore on click", () => {
    const onLoadMore = vi.fn()
    render(<LoadMore onLoadMore={onLoadMore} />)
    fireEvent.click(screen.getByRole("button", { name: /load more/i }))
    expect(onLoadMore).toHaveBeenCalledTimes(1)
  })

  it("shows the loading label and disables while loading", () => {
    const onLoadMore = vi.fn()
    render(<LoadMore onLoadMore={onLoadMore} loading />)
    const button = screen.getByRole("button", { name: /loading/i })
    expect(button).toBeDisabled()
    expect(button).toHaveAttribute("aria-busy", "true")
    fireEvent.click(button)
    expect(onLoadMore).not.toHaveBeenCalled()
  })

  it("renders the end status instead of the button when hasMore is false", () => {
    render(<LoadMore hasMore={false} />)
    expect(screen.queryByRole("button")).toBeNull()
    expect(screen.getByText("No more results")).toBeTruthy()
  })

  it("renders nothing at the end when endLabel is null", () => {
    const { container } = render(<LoadMore hasMore={false} endLabel={null} />)
    expect(container.firstChild).toBeNull()
  })
})
