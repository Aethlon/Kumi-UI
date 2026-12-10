import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { AgentAvatar } from "./agent-avatar"
import { agentAvatarFallbackVariants, agentAvatarVariants } from "./agent-avatar.variants"
import Example from "./examples/agent-avatar"

afterEach(cleanup)

describe("AgentAvatar", () => {
  it("renders tonal initials with an accessible name and status", () => {
    const { container } = render(<AgentAvatar name="Atlas Prime" status="running" />)
    expect(screen.getByText("AP")).toBeTruthy()
    const root = container.querySelector('[data-slot="agent-avatar"]')
    expect(root?.getAttribute("aria-label")).toBe("Atlas Prime, Running")
    expect(root?.getAttribute("data-status")).toBe("running")
  })

  it("renders the sigil face when requested", () => {
    const { container } = render(<AgentAvatar name="Atlas" sigil status="online" />)
    expect(container.querySelector('[data-slot="agent-mark"]')).toBeTruthy()
    expect(screen.queryByText("A")).toBeNull()
  })

  it("can hide the status dot", () => {
    const { container } = render(<AgentAvatar name="Atlas" status="running" showStatus={false} />)
    expect(container.querySelector("[aria-hidden]")).toBeNull()
  })

  it("re-pops the status dot when the status changes", () => {
    const { container, rerender } = render(<AgentAvatar name="Atlas" status="running" />)
    const first = container.querySelector('[data-slot="agent-avatar-status"]')
    expect(first?.getAttribute("data-status")).toBe("running")
    expect(first?.className).toContain("s02-check-pop")

    rerender(<AgentAvatar name="Atlas" status="error" />)
    const second = container.querySelector('[data-slot="agent-avatar-status"]')
    expect(second?.getAttribute("data-status")).toBe("error")
    expect(second).not.toBe(first)
    expect(second?.querySelector("span")?.className).toContain("ease-[var(--ease-snappy)]")
  })

  it("exposes token-only variants", () => {
    expect(agentAvatarVariants({ size: "lg" })).toContain("size-11")
    expect(agentAvatarFallbackVariants({ tone: "emerald" })).toContain("bg-rx-emerald/15")
  })
})

describe("AgentAvatarExample", () => {
  it("cycles status and toggles the sigil face", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Cycle status" }))
    expect(screen.getByText(/online/)).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="agent-mark"]').length).toBeGreaterThan(0)
    fireEvent.click(screen.getByRole("button", { name: "Sigil" }))
    expect(container.querySelectorAll('[data-slot="agent-mark"]')).toHaveLength(0)
    expect(container.querySelector('[data-slot="avatar-fallback"]')?.textContent).toBe("A")
  })

  it("autoplays the status loop when motion is allowed, then hands over on interaction", () => {
    const original = window.matchMedia
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      writable: true,
      value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      }),
    })
    vi.useFakeTimers()
    try {
      const { container } = render(<Example />)
      expect(container.querySelector('[data-autoplay="on"]')).toBeTruthy()
      expect(screen.getByText("running")).toBeTruthy()

      act(() => vi.advanceTimersByTime(2600))
      expect(screen.getByText("online")).toBeTruthy()

      fireEvent.pointerDown(container.querySelector("[data-autoplay]") as HTMLElement)
      expect(container.querySelector('[data-autoplay="handed-over"]')).toBeTruthy()

      act(() => vi.advanceTimersByTime(5200))
      expect(screen.getByText("online")).toBeTruthy()
    } finally {
      vi.useRealTimers()
      Object.defineProperty(window, "matchMedia", {
        configurable: true,
        writable: true,
        value: original,
      })
    }
  })
})
