import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { PulseGraph } from "./pulse-graph"
import Example from "./examples/pulse-graph"

afterEach(cleanup)

describe("PulseGraph", () => {
  it("renders the signal, bpm and running state", () => {
    const { container } = render(<PulseGraph bpm={84} running />)
    expect(container.querySelector('[data-slot="pulse-graph"]')).toBeTruthy()
    expect(screen.getByRole("img", { name: /signal at 84 beats per minute, running/ })).toBeTruthy()
    expect(screen.getByText(/84 BPM - RUNNING/)).toBeTruthy()
    expect(screen.getByRole("button", { name: "Pause pulse" })).toBeTruthy()
  })

  it("toggles run/pause via the built-in button and reports changes", () => {
    const onRunningChange = vi.fn()
    render(<PulseGraph defaultRunning onRunningChange={onRunningChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Pause pulse" }))
    expect(onRunningChange).toHaveBeenCalledWith(false)
    expect(screen.getByRole("button", { name: "Run pulse" })).toBeTruthy()
    expect(screen.getByText(/PAUSED/)).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Run pulse" }))
    expect(onRunningChange).toHaveBeenCalledWith(true)
  })

  it("gives the run toggle a 44px target", () => {
    render(<PulseGraph bpm={72} running />)
    expect(screen.getByRole("button", { name: "Pause pulse" }).className).toContain("min-h-11")
  })

  it("hands the living example over on first pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.firstElementChild as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByText(/84 BPM - Alert/)).toBeTruthy()
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("renders static when animated is false", () => {
    const { container } = render(<PulseGraph running animated={false} showToggle={false} />)
    expect(container.querySelector('[data-running="false"]')).toBeTruthy()
    expect(screen.queryByRole("button", { name: /pulse/ })).toBeNull()
  })
})
