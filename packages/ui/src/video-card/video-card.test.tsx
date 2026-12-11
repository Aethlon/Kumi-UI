import { act, fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import Example from "./examples/video-card"

describe("video-card", () => {
  it("renders progress, watched badge and remaining time", () => {
    const { container } = render(<Example />)
    expect(container.querySelectorAll('[data-slot="video-card"]')).toHaveLength(3)
    expect(screen.getAllByText(/64% watched/i).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/4:31 left/i).length).toBeGreaterThan(0)
    expect(screen.getByText("Watched")).toBeTruthy()
    expect(container.querySelector('[data-slot="progress"]')).toBeTruthy()
  })

  it("toggles play from the example and hands over on pointer press", () => {
    const { container } = render(<Example />)
    const shell = container.querySelector("[data-autoplay]") as HTMLElement
    expect(shell.getAttribute("data-autoplay")).toBe("static")

    fireEvent.click(screen.getByRole("button", { name: /Play Relay topology/ }))
    expect(screen.getByText(/Playing — Relay topology/)).toBeTruthy()

    fireEvent.pointerDown(shell)
    expect(shell.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("advances the first video's progress on the calm loop tick", () => {
    /* jsdom reports reduced motion by default; allow motion for this tick. */
    const motion = vi.spyOn(window, "matchMedia").mockImplementation(
      (query: string) =>
        ({
          matches: false,
          media: query,
          onchange: null,
          addListener: vi.fn(),
          removeListener: vi.fn(),
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          dispatchEvent: vi.fn(() => false),
        }) as unknown as MediaQueryList,
    )
    vi.useFakeTimers()
    try {
      render(<Example />)
      expect(screen.getAllByText(/64% watched/i).length).toBeGreaterThan(0)

      act(() => {
        vi.advanceTimersByTime(2600)
      })

      expect(screen.getAllByText(/82% watched/i).length).toBeGreaterThan(0)
      expect(screen.getByText(/Progress advanced on the first video/)).toBeTruthy()
    } finally {
      vi.useRealTimers()
      motion.mockRestore()
    }
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Example />)
    for (const element of container.querySelectorAll("[aria-labelledby],[aria-describedby]")) {
      for (const attr of ["aria-labelledby", "aria-describedby"] as const) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          expect(document.getElementById(id), `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })
})
