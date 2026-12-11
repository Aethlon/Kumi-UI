/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Banner } from "./banner"
import Example from "./examples/banner"

afterEach(() => {
  vi.useRealTimers()
})

const Story = () => <Example />

describe("banner", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("stages the exit before unmounting and reports dismissal", () => {
    vi.useFakeTimers()
    const originalMatchMedia = window.matchMedia
    // The global setup reports reduced motion; stub it off here so the
    // staged exit path runs, then restore it for the other tests.
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => undefined,
        removeListener: () => undefined,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
        dispatchEvent: () => false,
      }),
    })
    try {
      const onDismiss = vi.fn()
      render(
        <Banner dismissible onDismiss={onDismiss}>
          Agent run live
        </Banner>,
      )
      const dismiss = screen.getByRole("button", { name: "Dismiss" })
      expect(dismiss.className).toContain("min-h-11")
      const banner = screen.getByRole("region")
      expect(banner.getAttribute("data-open")).toBe("true")
      fireEvent.click(dismiss)
      expect(onDismiss).toHaveBeenCalledTimes(1)
      expect(screen.getByRole("region").getAttribute("data-state")).toBe("closed")
      expect(screen.getByRole("region").className).toContain("s02-dialog-out")
      act(() => {
        vi.advanceTimersByTime(250)
      })
      expect(screen.queryByRole("region")).toBeNull()
    } finally {
      Object.defineProperty(window, "matchMedia", { writable: true, value: originalMatchMedia })
    }
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })
})
