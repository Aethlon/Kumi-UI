import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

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
})
