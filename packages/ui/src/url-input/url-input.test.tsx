import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { UrlInput } from "./url-input"

describe("UrlInput", () => {
  it("renders a labelled url input", () => {
    render(<UrlInput label="Website" />)
    const input = screen.getByLabelText(/Website/) as HTMLInputElement
    expect(input.type).toBe("url")
    expect(input.inputMode).toBe("url")
  })

  it("rejects a bare domain without a protocol after blur", () => {
    render(<UrlInput label="Website" />)
    const input = screen.getByLabelText(/Website/)
    fireEvent.change(input, { target: { value: "example.com" } })
    fireEvent.blur(input)
    expect(input.getAttribute("aria-invalid")).toBe("true")
    expect(screen.getByRole("alert").textContent).toContain("full URL")
  })

  it("accepts a full https URL and reports keystrokes", () => {
    const onValueChange = vi.fn()
    render(<UrlInput label="Website" onValueChange={onValueChange} />)
    const input = screen.getByLabelText(/Website/)
    fireEvent.change(input, { target: { value: "https://example.com/docs" } })
    fireEvent.blur(input)
    expect(input.getAttribute("aria-invalid")).toBeFalsy()
    expect(onValueChange).toHaveBeenCalledWith("https://example.com/docs")
  })

  describe("micro-interactions", () => {
    afterEach(() => {
      vi.useRealTimers()
      vi.restoreAllMocks()
    })

    function allowMotion() {
      // tests/setup.ts reports reduced-motion as matching; the shake is
      // (correctly) skipped under it, so opt into motion for this suite.
      vi.spyOn(window, "matchMedia").mockImplementation(
        (query: string) =>
          ({
            matches: false,
            media: query,
            onchange: null,
            addListener: vi.fn(),
            removeListener: vi.fn(),
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
            dispatchEvent: vi.fn(() => false),
          }) as MediaQueryList,
      )
    }

    it("stages the hint/error message open with the grid-rows reveal", () => {
      const { container } = render(<UrlInput label="Website" hint="Include the protocol." />)
      const message = container.querySelector('[data-slot="url-input-message"]') as HTMLElement
      expect(message.getAttribute("data-open")).toBe("true")
      expect(message.className).toContain("[grid-template-rows:1fr]")
      const input = screen.getByLabelText(/Website/)
      expect(input.getAttribute("aria-describedby")).toContain("-hint")

      fireEvent.change(input, { target: { value: "example.com" } })
      fireEvent.blur(input)
      expect(screen.getByRole("alert").textContent).toContain("full URL")
      expect(input.getAttribute("aria-describedby")).toContain("-error")
    })

    it("shakes exactly once when the field enters its error state", () => {
      allowMotion()
      vi.useFakeTimers()
      const { container, rerender } = render(<UrlInput label="Website" value="https://example.com" />)
      const root = container.querySelector('[data-slot="url-input"]') as HTMLElement
      expect(root.getAttribute("data-shaking")).toBeNull()

      rerender(<UrlInput label="Website" value="https://example.com" error="Host unreachable." />)
      expect(root.getAttribute("data-shaking")).toBe("true")
      act(() => {
        vi.advanceTimersByTime(50)
      })
      expect(root.style.transform).toBe("translateX(3px)")
      act(() => {
        vi.advanceTimersByTime(150)
      })
      expect(root.getAttribute("data-shaking")).toBeNull()
      act(() => {
        vi.advanceTimersByTime(1000)
      })
      expect(root.getAttribute("data-shaking")).toBeNull()
      expect(root.style.transform).toBe("")
    })

    it("marks a valid address and pops the tick; the field is a 44px target on touch", () => {
      const { container } = render(<UrlInput label="Website" value="https://example.com/docs" />)
      const root = container.querySelector('[data-slot="url-input"]') as HTMLElement
      expect(root.getAttribute("data-valid")).toBe("true")
      expect(root.querySelector(".s02-pop-in")).toBeTruthy()
      expect(root.className).toContain("[&_[data-slot=input-group]]:min-h-11")
    })
  })
})
