import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { AsyncSelect } from "./async-select"

const OPTIONS = [
  { value: "apple", label: "Apple" },
  { value: "apricot", label: "Apricot" },
  { value: "banana", label: "Banana" },
]

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

beforeEach(() => {
  vi.useFakeTimers()
})

describe("AsyncSelect", () => {
  it("shows loading after debounce, then simulated results, and selects on click", async () => {
    const onValueChange = vi.fn()
    render(<AsyncSelect label="Fruit" options={OPTIONS} debounceMs={200} delayMs={300} onValueChange={onValueChange} />)
    const input = screen.getByLabelText("Fruit")
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: "ap" } })
    expect(screen.getByText("Searching…")).toBeTruthy()
    await act(async () => {
      vi.advanceTimersByTime(200)
    })
    expect(screen.getByText("Searching…")).toBeTruthy()
    await act(async () => {
      vi.advanceTimersByTime(300)
    })
    expect(screen.queryByText("Searching…")).toBeNull()
    fireEvent.click(screen.getByRole("option", { name: "Apricot" }))
    expect(onValueChange).toHaveBeenCalledWith("apricot")
  })

  it("resolves loadOptions results and supports Enter to select", async () => {
    const onValueChange = vi.fn()
    const loadOptions = vi.fn(async (q: string) =>
      OPTIONS.filter((o) => o.label.toLowerCase().includes(q.toLowerCase())),
    )
    render(<AsyncSelect label="Fruit" loadOptions={loadOptions} debounceMs={100} onValueChange={onValueChange} />)
    const input = screen.getByLabelText("Fruit")
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: "ban" } })
    await act(async () => {
      vi.advanceTimersByTime(100)
    })
    await act(async () => {})
    expect(screen.getByRole("option", { name: "Banana" })).toBeTruthy()
    fireEvent.keyDown(input, { key: "Enter" })
    expect(onValueChange).toHaveBeenCalledWith("banana")
  })

  it("cancels timers on unmount without further updates", async () => {
    const { unmount } = render(<AsyncSelect label="Fruit" options={OPTIONS} debounceMs={100} delayMs={100} />)
    const input = screen.getByLabelText("Fruit")
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: "ap" } })
    unmount()
    await act(async () => {
      vi.advanceTimersByTime(1000)
    })
    expect(screen.queryByLabelText("Fruit")).toBeNull()
  })
})
