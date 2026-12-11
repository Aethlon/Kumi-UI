import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { InfiniteNav } from "./infinite-nav"
import Example from "./examples/infinite-nav"

describe("InfiniteNav", () => {
  it("fires onLoadMore from the fallback button", () => {
    const onLoadMore = vi.fn()
    render(<InfiniteNav onLoadMore={onLoadMore} />)
    fireEvent.click(screen.getByRole("button", { name: /load more/i }))
    expect(onLoadMore).toHaveBeenCalledTimes(1)
  })

  it("disables the button and shows the loading label while loading", () => {
    const onLoadMore = vi.fn()
    render(<InfiniteNav onLoadMore={onLoadMore} loading />)
    const button = screen.getByRole("button", { name: /loading/i })
    expect(button).toBeDisabled()
    fireEvent.click(button)
    expect(onLoadMore).not.toHaveBeenCalled()
  })

  it("renders the end label and no button when hasMore is false", () => {
    render(<InfiniteNav onLoadMore={vi.fn()} hasMore={false} />)
    expect(screen.queryByRole("button")).toBeNull()
    const end = screen.getByText("End of results")
    expect(end).toBeTruthy()
    expect(end.className).toContain("s02-pop-in")
    expect(end.className).toContain("motion-reduce:animate-none")
  })

  it("renders the living example statically under reduced motion", () => {
    const { container } = render(<Example />)
    // jsdom reports prefers-reduced-motion, so the loop must stay parked.
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(container.textContent).toContain("4 / 16 LOADED")
  })

  it("falls back to the button when the observer never fires", () => {
    // The jsdom IntersectionObserver stub (tests/setup.ts) is
    // non-writable/non-configurable and never intersects, which
    // exercises the guarded fallback path: mounting must not throw,
    // scroll-triggered loading stays silent, and the button works.
    const onLoadMore = vi.fn()
    render(<InfiniteNav onLoadMore={onLoadMore} />)
    expect(onLoadMore).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole("button", { name: /load more/i }))
    expect(onLoadMore).toHaveBeenCalledTimes(1)
  })
})
