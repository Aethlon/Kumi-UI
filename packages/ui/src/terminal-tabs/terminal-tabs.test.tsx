import { act, fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TerminalTabs } from "./terminal-tabs"
import { terminalTabsVariants } from "./terminal-tabs.variants"
import Example from "./examples/terminal-tabs"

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

const TABS = [
  { id: "dev", label: "dev", status: "running" as const },
  { id: "build", label: "build", meta: ":3001" },
]

describe("TerminalTabs", () => {
  it("selects a tab and reports the change", () => {
    const onTabChange = vi.fn()
    render(<TerminalTabs tabs={TABS} activeId="dev" onTabChange={onTabChange} />)
    const dev = screen.getByRole("tab", { name: /dev/ })
    expect(dev.className).toContain("min-h-11")
    expect(dev.className).toContain("active:scale-[0.98]")
    expect(dev.querySelector(".s02-breathe")).toBeTruthy()
    fireEvent.click(screen.getByRole("tab", { name: /build/ }))
    expect(onTabChange).toHaveBeenCalledWith("build")
  })

  it("closes without selecting, and moves selection with arrow keys", () => {
    const onClose = vi.fn()
    const onTabChange = vi.fn()
    const { container } = render(
      <TerminalTabs tabs={TABS} activeId="dev" onTabChange={onTabChange} onClose={onClose} />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Close build" }))
    expect(onClose).toHaveBeenCalledWith("build")
    expect(onTabChange).not.toHaveBeenCalled()
    const list = container.querySelector('[data-slot="terminal-tabs"]') as HTMLElement
    fireEvent.keyDown(list, { key: "ArrowRight" })
    expect(onTabChange).toHaveBeenCalledWith("build")
  })

  it("exposes token-only variants", () => {
    expect(terminalTabsVariants({ variant: "default" })).toContain("border-border/35")
    expect(terminalTabsVariants({ variant: "flush" })).toContain("border-b")
  })
})

describe("TerminalTabsExample", () => {
  it("adds and closes sessions", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Add terminal" }))
    expect(screen.getByRole("tab", { name: /shell-2/ })).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Close shell-2" }))
    expect(screen.queryByRole("tab", { name: /shell-2/ })).toBeNull()
  })

  it("advances the active session on its autoplay loop", () => {
    vi.useFakeTimers()
    const spy = motionEnabled()
    try {
      render(<Example />)
      expect(screen.getByRole("tab", { name: /dev/ }).getAttribute("aria-selected")).toBe("true")
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getByRole("tab", { name: /build/ }).getAttribute("aria-selected")).toBe("true")
      expect(screen.getByText(/Active session: build/)).toBeTruthy()
    } finally {
      spy.mockRestore()
      vi.useRealTimers()
    }
  })
})
