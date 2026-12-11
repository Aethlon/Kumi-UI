import { fireEvent, render, screen } from "@testing-library/react"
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
    const { container } = render(<LogStream lines={LINES} onPausedChange={onPausedChange} />)
    const button = screen.getByRole("button", { name: "Pause" })
    expect(button.getAttribute("aria-pressed")).toBe("false")
    const indicator = container.querySelector("[data-live-indicator]")
    expect(indicator?.getAttribute("data-live-indicator")).toBe("live")
    expect(indicator?.className).toContain("s02-breathe")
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

  it("renders a representative static seed under reduced motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getByText("worker-3 connected to queue")).toBeTruthy()
    expect(screen.getByText("job #A013F finished in 412ms")).toBeTruthy()
  })

  it("hands over permanently on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("pauses from the example pause control", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Pause" }))
    expect(screen.getByText("Paused")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Resume" }).getAttribute("aria-pressed")).toBe("true")
  })
})
