import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { LogStream } from "./log-stream"
import { logStreamVariants } from "./log-stream.variants"
import Example from "./examples/log-stream"

const LINES = [
  { id: "1", time: "08:42:01", level: "info" as const, text: "worker connected" },
  { id: "2", time: "08:42:04", level: "success" as const, text: "job finished" },
]

describe("LogStream", () => {
  it("renders rows in a live log region", () => {
    render(<LogStream lines={LINES} />)
    expect(screen.getByRole("log", { name: "Live log" })).toBeTruthy()
    expect(screen.getByText("worker connected")).toBeTruthy()
    expect(screen.getByText("Live")).toBeTruthy()
  })

  it("toggles pause and reports it", () => {
    const onPausedChange = vi.fn()
    render(<LogStream lines={LINES} onPausedChange={onPausedChange} />)
    const button = screen.getByRole("button", { name: "Pause" })
    expect(button.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(button)
    expect(onPausedChange).toHaveBeenCalledWith(true)
  })

  it("exposes token-only variants", () => {
    expect(logStreamVariants({ variant: "default" })).toContain("border-border/35")
    expect(logStreamVariants({ variant: "flush" })).toContain("bg-transparent")
  })
})

describe("LogStreamExample", () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it("appends lines on a timer and freezes while paused", () => {
    vi.useFakeTimers()
    render(<Example />)
    act(() => {
      vi.advanceTimersByTime(1200)
    })
    expect(screen.getByText("worker-3 connected to queue")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Pause" }))
    act(() => {
      vi.advanceTimersByTime(3600)
    })
    expect(screen.getAllByText("worker-3 connected to queue").length).toBe(1)
  })
})
