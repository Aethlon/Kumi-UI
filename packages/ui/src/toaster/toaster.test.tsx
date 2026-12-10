import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Toaster } from "./toaster"

afterEach(() => {
  vi.useRealTimers()
})

describe("Toaster", () => {
  it("renders the seeded deck through a polite toast viewport", () => {
    render(<Toaster />)
    expect(screen.getByText("Migration verified")).toBeTruthy()
    expect(screen.getByText("Pushing canary build #420")).toBeTruthy()
    expect(
      document.querySelector('[data-slot="toaster-viewport"]')?.getAttribute("aria-live"),
    ).toBe("polite")
  })

  it("morphs the promise toast from loading to done on its timer", () => {
    vi.useFakeTimers()
    render(<Toaster />)

    fireEvent.click(screen.getByRole("button", { name: "Trigger promise toast" }))
    expect(screen.getByText("Syncing trace archive…")).toBeTruthy()

    act(() => {
      vi.advanceTimersByTime(900)
    })
    expect(screen.getByText("Trace archive synced")).toBeTruthy()
    expect(screen.queryByText("Syncing trace archive…")).toBeNull()
  })

  it("clears the deck and keeps the action targets at 44px", () => {
    vi.useFakeTimers()
    render(<Toaster />)

    expect(screen.getByRole("button", { name: "Trigger promise toast" }).className).toContain(
      "min-h-11",
    )
    fireEvent.click(screen.getByRole("button", { name: "Clear all" }))
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(screen.queryByText("Migration verified")).toBeNull()
  })
})
