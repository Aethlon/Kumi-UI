import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { FormSummary } from "./form-summary"
import Example from "./examples/form-summary"

function allowMotion() {
  const original = window.matchMedia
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
  return () => {
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      writable: true,
      value: original,
    })
  }
}

afterEach(() => {
  vi.useRealTimers()
})

describe("FormSummary", () => {
  it("renders nothing when there are no items", () => {
    const { container } = render(<FormSummary items={[]} />)
    expect(container.querySelector('[data-slot="form-summary"]')).toBeNull()
  })

  it("lists problems with a count-aware title", () => {
    render(
      <FormSummary
        items={[
          { label: "Email address", message: "needs an @", fieldId: "fs-email" },
          { label: "Password", message: "too short", fieldId: "fs-password" },
        ]}
      />,
    )
    expect(screen.getByRole("alert").textContent).toContain("There are 2 problems to fix")
    expect(screen.getByText(/needs an @/)).toBeTruthy()
    expect(screen.getAllByRole("button")).toHaveLength(2)
  })

  it("focuses the field and calls onItemSelect when an item is activated", () => {
    const onItemSelect = vi.fn()
    render(
      <div>
        <input id="fs-email" aria-label="Email address" />
        <FormSummary
          items={[{ label: "Email address", message: "needs an @", fieldId: "fs-email" }]}
          onItemSelect={onItemSelect}
        />
      </div>,
    )
    fireEvent.click(screen.getByRole("button", { name: /email address/i }))
    expect(document.activeElement?.id).toBe("fs-email")
    expect(onItemSelect).toHaveBeenCalledWith(
      expect.objectContaining({ label: "Email address", fieldId: "fs-email" }),
    )
  })

  it("stages its entrance and keeps a 44px touch target on each problem row", () => {
    const { container } = render(
      <FormSummary items={[{ label: "Email address", message: "needs an @", fieldId: "fs-email" }]} />,
    )
    const summary = container.querySelector('[data-slot="form-summary"]') as HTMLElement
    expect(summary.getAttribute("data-open")).toBe("true")
    expect(summary.className).toContain("data-open:s02-dialog-in")
    expect(summary.className).toContain("data-closed:s02-dialog-out")
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    const row = screen.getByRole("button", { name: /email address/i })
    expect(row.className).toContain("min-h-11")
    expect(row.className).toContain("active:scale-[0.98]")
    expect(row.className).toContain("focus-visible:ring-3")
  })

  it("plays an exit before unmounting when the problems clear, then is gone", () => {
    const restore = allowMotion()
    vi.useFakeTimers()
    try {
      const { container, rerender } = render(
        <FormSummary items={[{ label: "Name", message: "is required" }]} />,
      )
      const summary = container.querySelector('[data-slot="form-summary"]') as HTMLElement
      rerender(<FormSummary items={[]} />)
      act(() => {
        vi.advanceTimersByTime(0)
      })
      // Exit frame: still present, marked closed, last count frozen.
      expect(container.querySelector('[data-slot="form-summary"]')).toBeTruthy()
      expect(summary.getAttribute("data-closed")).toBe("true")
      expect(summary.textContent).toContain("There is 1 problem to fix")

      act(() => {
        vi.advanceTimersByTime(180)
      })
      expect(container.querySelector('[data-slot="form-summary"]')).toBeNull()
    } finally {
      restore()
    }
  })

  it("hands the living example over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]") as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("uses a singular title for one problem", () => {
    render(<FormSummary items={[{ label: "Name", message: "is required" }]} />)
    expect(screen.getByText("There is 1 problem to fix")).toBeTruthy()
  })
})
