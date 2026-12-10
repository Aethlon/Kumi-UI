import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { PulseGraph } from "./pulse-graph"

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

  it("renders static when animated is false", () => {
    const { container } = render(<PulseGraph running animated={false} showToggle={false} />)
    expect(container.querySelector('[data-running="false"]')).toBeTruthy()
    expect(screen.queryByRole("button", { name: /pulse/ })).toBeNull()
  })
})
