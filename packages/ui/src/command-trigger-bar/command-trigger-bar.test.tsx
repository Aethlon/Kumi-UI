import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { CommandTriggerBar } from "./command-trigger-bar"
import { commandTriggerBarVariants } from "./command-trigger-bar.variants"
import Example from "./examples/command-trigger-bar"


/* jsdom reports prefers-reduced-motion: reduce by default (tests/setup.ts);
   this lets a living-example test observe the motion-allowed loop without
   touching wall-clock timers. */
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

describe("CommandTriggerBar", () => {
  it("renders a command palette trigger with a ⌘K hint", () => {
    render(<CommandTriggerBar />)
    const trigger = screen.getByRole("button", { name: "Open command palette" })
    expect(trigger).toBeTruthy()
    expect(screen.getByText("Search or run a command")).toBeTruthy()
    expect(screen.getByText("K")).toBeTruthy()
  })

  it("calls onOpen and onClick when activated", () => {
    const onOpen = vi.fn()
    const onClick = vi.fn()
    render(<CommandTriggerBar onOpen={onOpen} onClick={onClick} />)
    fireEvent.click(screen.getByRole("button", { name: "Open command palette" }))
    expect(onOpen).toHaveBeenCalledTimes(1)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("supports a custom placeholder, badge and quiet variant", () => {
    render(<CommandTriggerBar placeholder="Type a command" badge="12" variant="quiet" size="sm" />)
    expect(screen.getByText("Type a command")).toBeTruthy()
    expect(screen.getByText("12")).toBeTruthy()
    expect(commandTriggerBarVariants({ variant: "quiet" })).toContain("bg-transparent")
    expect(commandTriggerBarVariants({ variant: "panel" })).toContain("rounded-2xl")
  })

  it("example readout counts opens", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Open command palette" }))
    fireEvent.click(screen.getByRole("button", { name: "Open command palette" }))
    expect(screen.getByText("OPENED / 2×")).toBeTruthy()
  })

  it("keeps a 44px touch target with eased press feedback at every size", () => {
    render(<CommandTriggerBar size="sm" />)
    const trigger = screen.getByRole("button", { name: "Open command palette" })
    expect(trigger.className).toContain("min-h-11")
    expect(trigger.className).toContain("active:scale-[0.98]")
    expect(trigger.className).toContain("active:bg-accent")
    expect(trigger.className).toContain("focus-visible:ring-3")
    expect(commandTriggerBarVariants({ size: "sm" })).toContain("min-h-11")
  })

  describe("living example", () => {
    afterEach(() => {
      vi.useRealTimers()
    })

    it("rotates the placeholder every 2.6s", () => {
      vi.useFakeTimers()
      const motionSpy = motionEnabled()
      render(<Example />)
      motionSpy.mockRestore()
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getByText("Deploy relay")).toBeTruthy()
    })
  })
})
