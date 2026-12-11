import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { TreeSelect } from "./tree-select"

const OPTIONS = [
  {
    value: "fruit",
    label: "Fruit",
    children: [
      { value: "apple", label: "Apple" },
      {
        value: "citrus",
        label: "Citrus",
        children: [{ value: "lemon", label: "Lemon" }],
      },
    ],
  },
]

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

describe("TreeSelect", () => {
  it("renders indented options with aria-level by depth", () => {
    render(<TreeSelect label="Category" options={OPTIONS} />)
    const input = screen.getByLabelText("Category")
    fireEvent.focus(input)
    const lemon = screen.getByRole("option", { name: "Lemon" })
    expect(lemon.getAttribute("aria-level")).toBe("3")
    expect((lemon as HTMLElement).style.paddingLeft).toBe("3rem")
    expect(screen.getByRole("option", { name: "Fruit" }).getAttribute("aria-level")).toBe("1")
  })

  it("selects a nested option by click", () => {
    const onValueChange = vi.fn()
    render(<TreeSelect label="Category" options={OPTIONS} onValueChange={onValueChange} />)
    fireEvent.focus(screen.getByLabelText("Category"))
    fireEvent.click(screen.getByRole("option", { name: "Lemon" }))
    expect(onValueChange).toHaveBeenCalledWith("lemon")
  })

  it("selects with ArrowDown and Enter", () => {
    const onValueChange = vi.fn()
    render(<TreeSelect label="Category" options={OPTIONS} onValueChange={onValueChange} />)
    const input = screen.getByLabelText("Category")
    fireEvent.focus(input)
    fireEvent.keyDown(input, { key: "ArrowDown" })
    fireEvent.keyDown(input, { key: "Enter" })
    expect(onValueChange).toHaveBeenCalledWith("apple")
  })
})

describe("TreeSelect listbox presence", () => {
  it("enters with data-open/menu-in and exits staged before unmount", () => {
    vi.useFakeTimers()
    // jsdom setup mocks reduced motion (instant unmount by design); stub a
    // non-reduced query here so the exit presence is observable.
    const originalMatchMedia = window.matchMedia
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      writable: true,
      value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      }),
    })
    const { container } = render(<TreeSelect label="Category" options={OPTIONS} />)
    const input = screen.getByLabelText("Category")
    fireEvent.focus(input)
    const listbox = () => container.querySelector('[data-slot="tree-select-listbox"]')
    expect(listbox()?.getAttribute("data-open")).toBe("true")
    expect(listbox()?.className).toContain("data-open:s02-menu-in")
    expect(listbox()?.className).toContain("data-closed:s02-menu-out")
    expect(screen.getByRole("option", { name: "Lemon" }).className).toContain("min-h-11")
    expect(container.querySelector('[data-slot="tree-select"]')?.getAttribute("data-open")).toBe("true")

    fireEvent.keyDown(input, { key: "Escape" })
    expect(input.getAttribute("aria-expanded")).toBe("false")
    expect(listbox()?.getAttribute("data-closed")).toBe("true")
    expect(listbox()?.className).toContain("pointer-events-none")

    act(() => {
      vi.advanceTimersByTime(200)
    })
    expect(listbox()).toBeNull()
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      writable: true,
      value: originalMatchMedia,
    })
  })

  it("restarts cleanly when reopened during the exit", () => {
    vi.useFakeTimers()
    const { container } = render(<TreeSelect label="Category" options={OPTIONS} />)
    const input = screen.getByLabelText("Category")
    fireEvent.focus(input)
    fireEvent.keyDown(input, { key: "Escape" })
    fireEvent.focus(input)
    const listbox = container.querySelector('[data-slot="tree-select-listbox"]')
    expect(listbox?.getAttribute("data-open")).toBe("true")
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(container.querySelector('[data-slot="tree-select-listbox"]')).toBeTruthy()
  })
})
