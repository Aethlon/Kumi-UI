import { act, fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { InfoFrame } from "./info-frame"
import Example from "./examples/info-frame"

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
  return () =>
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      writable: true,
      value: original,
    })
}

describe("InfoFrame", () => {
  it("renders its signal label, heading and copy", () => {
    const { container } = render(<InfoFrame>Shortcuts follow your layout.</InfoFrame>)
    expect(container.querySelector('[data-slot="info-frame-signal"]')).toBeTruthy()
    expect(screen.getByText("Info")).toBeTruthy()
    expect(screen.getByText("Good to know")).toBeTruthy()
    expect(screen.getByText("Shortcuts follow your layout.")).toBeTruthy()
  })

  it("fires onAction from the built-in action button", () => {
    const onAction = vi.fn()
    render(
      <InfoFrame onAction={onAction} actionLabel="Got it">
        Shortcuts follow your layout.
      </InfoFrame>,
    )
    fireEvent.click(screen.getByRole("button", { name: "Got it" }))
    expect(onAction).toHaveBeenCalledTimes(1)
  })

  it("renders the quiet variant without card chrome", () => {
    const { container } = render(<InfoFrame variant="quiet">Quiet body</InfoFrame>)
    const frame = container.querySelector('[data-slot="info-frame"]') as HTMLElement
    expect(frame.className).toContain("border-border/35")
    expect(frame.className).toContain("bg-transparent")
  })
})

describe("InfoFrameExample", () => {
  it("stays static under reduced motion, counts actions and hands over", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getByText("Frame default / Reads 00")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Got it" }))
    expect(screen.getByText("Frame default / Reads 01")).toBeTruthy()

    fireEvent.pointerDown(container.querySelector("[data-autoplay]") as HTMLElement)
    expect(container.querySelector('[data-autoplay="handed-over"]')).toBeTruthy()
  })

  it("autoplays the variant loop when motion is allowed", () => {
    const restore = allowMotion()
    vi.useFakeTimers()
    try {
      const { container } = render(<Example />)
      expect(container.querySelector('[data-autoplay="on"]')).toBeTruthy()

      act(() => vi.advanceTimersByTime(2600))
      expect(screen.getByText("Frame quiet / Reads 00")).toBeTruthy()
    } finally {
      vi.useRealTimers()
      restore()
    }
  })
})
