import { act, fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TerminalHeader } from "./terminal-header"
import { terminalHeaderVariants } from "./terminal-header.variants"
import Example from "./examples/terminal-header"

/* jsdom reports prefers-reduced-motion: reduce by default; this helper lets a
   test observe the motion-allowed autoplay states. */
function motionEnabled() {
  return vi.spyOn(window, "matchMedia").mockImplementation(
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
}

describe("TerminalHeader", () => {
  it("renders title, status pill and branch", () => {
    render(<TerminalHeader title="kumi — zsh" subtitle="~/grid" branch="main" status="running" />)
    expect(screen.getByText("kumi — zsh")).toBeTruthy()
    expect(screen.getByText("~/grid")).toBeTruthy()
    expect(screen.getByText("main")).toBeTruthy()
    const pill = screen.getByText("Running")
    expect(pill).toBeTruthy()
    expect(pill.className).toContain("font-dotmatrix")
    expect(pill.querySelector(".s02-breathe")).toBeTruthy()
  })

  it("close button has a coarse-pointer 44px target and press feedback", () => {
    render(<TerminalHeader title="dev" status="idle" onClose={vi.fn()} />)
    const close = screen.getByRole("button", { name: "Close terminal" })
    expect(close.className).toContain("pointer-coarse:min-h-11")
    expect(close.className).toContain("active:scale-[0.98]")
  })

  it("calls onClose from the close button", () => {
    const onClose = vi.fn()
    render(<TerminalHeader title="dev" status="idle" onClose={onClose} />)
    fireEvent.click(screen.getByRole("button", { name: "Close terminal" }))
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it("exposes token-only variants", () => {
    expect(terminalHeaderVariants({ variant: "default" })).toContain("border-border/35")
    expect(terminalHeaderVariants({ variant: "flush" })).toContain("border-b")
    expect(terminalHeaderVariants({ size: "sm" })).toContain("min-h-9")
  })
})

describe("TerminalHeaderExample", () => {
  it("closes from the header close button", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Close terminal" }))
    expect(screen.getByText("Terminal closed.")).toBeTruthy()
  })

  it("cycles status on its autoplay loop when motion is allowed", () => {
    vi.useFakeTimers()
    const spy = motionEnabled()
    try {
      render(<Example />)
      expect(screen.getByText(/Status: running/)).toBeTruthy()
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getByText(/Status: done/)).toBeTruthy()
    } finally {
      spy.mockRestore()
      vi.useRealTimers()
    }
  })
})
