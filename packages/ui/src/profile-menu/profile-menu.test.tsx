import { act, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import Example from "./examples/profile-menu"

/* jsdom has no real media query list; this stub lets a test choose whether the
   user prefers reduced motion while autoplay is exercised. */
function mockReducedMotion(reduced: boolean) {
  const original = window.matchMedia
  window.matchMedia = ((query: string) => ({
    matches: reduced && query.includes("prefers-reduced-motion"),
    media: query,
    onchange: null,
    addListener: () => undefined,
    removeListener: () => undefined,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    dispatchEvent: () => false,
  })) as typeof window.matchMedia
  return () => {
    window.matchMedia = original
  }
}

afterEach(() => {
  vi.useRealTimers()
})

describe("profile-menu", () => {
  it("renders the avatar trigger with an accessible name and no open menu", () => {
    render(<Example />)
    expect(screen.getByRole("button", { name: "Account menu" })).toBeTruthy()
    expect(screen.queryByRole("menu")).toBeNull()
  })

  it("opens the menu with account details and closes on Escape", async () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Account menu" }))
    const menu = await screen.findByRole("menu")
    expect(screen.getByText("Ada Merritt")).toBeTruthy()
    expect(screen.getByText("ada@acme.example")).toBeTruthy()
    expect(screen.getByText("TEAM")).toBeTruthy()
    expect(screen.getByRole("progressbar", { name: "Profile completion" })).toBeTruthy()
    expect(screen.getByRole("menuitem", { name: "Settings" })).toBeTruthy()
    fireEvent.keyDown(menu, { key: "Escape" })
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull())
  })

  it("selects an item, closes the menu and reports the action", async () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Account menu" }))
    fireEvent.click(await screen.findByRole("menuitem", { name: "Billing" }))
    expect(await screen.findByText("LAST ACTION - BILLING")).toBeTruthy()
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull())
  })

  it("autoplays profile completion, pauses on hover and hands over when opened", () => {
    vi.useFakeTimers()
    const restore = mockReducedMotion(false)
    try {
      const { container } = render(<Example />)
      const root = container.firstElementChild as HTMLElement
      expect(root.getAttribute("data-autoplay")).toBe("playing")
      expect(screen.getByText(/PROFILE 60%/)).toBeTruthy()

      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getByText(/PROFILE 75%/)).toBeTruthy()

      fireEvent.pointerEnter(root)
      expect(root.getAttribute("data-autoplay")).toBe("paused")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(screen.getByText(/PROFILE 75%/)).toBeTruthy()

      fireEvent.pointerLeave(root)
      fireEvent.click(screen.getByRole("button", { name: "Account menu" }))
      expect(root.getAttribute("data-autoplay")).toBe("handed-over")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(screen.getByText(/PROFILE 75%/)).toBeTruthy()
    } finally {
      restore()
    }
  })

  it("stays static under reduced motion", () => {
    vi.useFakeTimers()
    const restore = mockReducedMotion(true)
    try {
      const { container } = render(<Example />)
      const root = container.firstElementChild as HTMLElement
      expect(root.getAttribute("data-autoplay")).toBe("reduced")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(screen.getByText(/PROFILE 60%/)).toBeTruthy()
    } finally {
      restore()
    }
  })
})
