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

  it("resolves a controlled value to its label in the closed input and readout", () => {
    render(<AsyncSelect label="Fruit" options={OPTIONS} value="banana" />)
    const input = screen.getByLabelText("Fruit") as HTMLInputElement
    expect(input.value).toBe("Banana")
    expect(screen.getByText("BANANA")).toBeTruthy()
  })

  it("stages the popup with menu tweens, a rotating chevron and 44px rows", async () => {
    const { container } = render(<AsyncSelect label="Fruit" options={OPTIONS} />)
    const input = screen.getByLabelText("Fruit")
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: "ap" } })
    const listbox = screen.getByRole("listbox")
    expect(listbox.className).toContain("data-open:s02-menu-in")
    expect(listbox.className).toContain("data-closed:s02-menu-out")
    expect(listbox.className).toContain("max-w-[calc(100vw-1.5rem)]")
    expect(listbox.className).toContain("overscroll-contain")
    expect(container.querySelector("svg.rotate-180")).toBeTruthy()

    await act(async () => {
      vi.advanceTimersByTime(700)
    })
    const option = screen.getByRole("option", { name: "Apricot" })
    expect(option.className).toContain("min-h-11")
    expect(option.className).toContain("active:scale-[0.98]")
    expect(option.className).toContain("sm:min-h-9")
  })

  it("keeps the popup mounted through its exit tween, then unmounts it", async () => {
    render(<AsyncSelect label="Fruit" options={OPTIONS} debounceMs={100} delayMs={100} />)
    const input = screen.getByLabelText("Fruit")
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: "ban" } })
    await act(async () => {
      vi.advanceTimersByTime(200)
    })
    fireEvent.click(screen.getByRole("option", { name: "Banana" }))
    const closing = screen.getByRole("listbox")
    expect(closing.getAttribute("data-closed")).not.toBeNull()
    expect(closing.className).toContain("data-closed:s02-menu-out")

    await act(async () => {
      vi.advanceTimersByTime(200)
    })
    expect(screen.queryByRole("listbox")).toBeNull()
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
