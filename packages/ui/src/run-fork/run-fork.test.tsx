import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { RunFork } from "./run-fork"
import RunForkExample from "./examples/run-fork"

afterEach(() => { vi.useRealTimers() })

describe("run-fork", () => {
  it("forks with a forking state, then confirms the new branch", () => {
    vi.useFakeTimers()
    render(<RunForkExample />)
    fireEvent.click(screen.getByRole("button", { name: /Fork run/ }))
    expect(screen.getByRole("button", { name: /Forking/ })).toBeTruthy()
    act(() => { vi.advanceTimersByTime(900) })
    expect(screen.getByText(/Forked settings-alt-layout/)).toBeTruthy()
  })

  it("uses the typed branch name", () => {
    vi.useFakeTimers()
    render(<RunForkExample />)
    const input = screen.getByLabelText("New branch name")
    fireEvent.change(input, { target: { value: "alt-hero" } })
    fireEvent.click(screen.getByRole("button", { name: /Fork run/ }))
    act(() => { vi.advanceTimersByTime(900) })
    expect(screen.getByText(/Forked alt-hero —/)).toBeTruthy()
  })

  it("reveals the forked result with an eased grid tween, inert while closed", () => {
    vi.useFakeTimers()
    const { container } = render(<RunFork defaultBranchName="alt" />)
    const result = container.querySelector('[data-slot="run-fork-result"]') as HTMLElement
    expect(result.className).toContain("grid-rows-[0fr]")
    expect(result.className).toContain("motion-reduce:transition-none")
    expect(result.getAttribute("aria-hidden")).toBe("true")
    expect(result.hasAttribute("inert")).toBe(true)

    fireEvent.click(screen.getByRole("button", { name: /Fork run/ }))
    act(() => { vi.advanceTimersByTime(900) })

    expect(result.className).toContain("grid-rows-[1fr]")
    expect(result.getAttribute("data-open")).toBe("")
    expect(result.getAttribute("aria-hidden")).toBe("false")
    expect(result.hasAttribute("inert")).toBe(false)

    fireEvent.click(screen.getByRole("button", { name: /Fork again/ }))
    expect(result.className).toContain("grid-rows-[0fr]")
  })

  it("publishes status changes on the root for tweened badge and icon states", () => {
    vi.useFakeTimers()
    const { container } = render(<RunFork defaultBranchName="alt" />)
    const root = container.querySelector('[data-slot="run-fork"]') as HTMLElement
    expect(root.getAttribute("data-status")).toBe("idle")
    fireEvent.click(screen.getByRole("button", { name: /Fork run/ }))
    expect(root.getAttribute("data-status")).toBe("forking")
    act(() => { vi.advanceTimersByTime(900) })
    expect(root.getAttribute("data-status")).toBe("forked")
    expect(screen.getByText("FORKED")).toBeTruthy()
  })
})
