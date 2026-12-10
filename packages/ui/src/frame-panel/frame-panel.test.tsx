import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { FramePanel } from "./frame-panel"
import { framePanelBodyVariants, framePanelVariants } from "./frame-panel.variants"
import Example from "./examples/frame-panel"

/* jsdom's setup reports prefers-reduced-motion as matching; opt this file into
   "motion allowed" only for the autoplay assertion, then restore. */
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

afterEach(() => {
  vi.useRealTimers()
})

describe("FramePanel", () => {
  it("renders header/body/footer strips as a section", () => {
    const { container } = render(
      <FramePanel
        title="Runs today"
        meta="12 total"
        footer={<span>Live</span>}
        footerMeta="auto-refresh"
        actions={<button type="button">Record</button>}
      >
        <p>panel body</p>
      </FramePanel>,
    )

    const root = container.querySelector('[data-slot="frame-panel"]')
    expect(root?.tagName).toBe("SECTION")
    expect(root?.getAttribute("data-variant")).toBe("default")
    expect(screen.getByText("Runs today")).toBeTruthy()
    expect(screen.getByText("12 total")).toBeTruthy()
    expect(screen.getByText("panel body")).toBeTruthy()
    expect(screen.getByText("Live")).toBeTruthy()
    expect(screen.getByText("auto-refresh")).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-panel-body"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-header"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-footer"]')).toBeTruthy()
  })

  it("omits strips when no header or footer props are given", () => {
    const { container } = render(<FramePanel>bare panel</FramePanel>)

    expect(screen.getByText("bare panel")).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-header"]')).toBeNull()
    expect(container.querySelector('[data-slot="frame-footer"]')).toBeNull()
  })

  it("collapses the footer strip with a reversible inline reveal", () => {
    const { container, rerender } = render(
      <FramePanel footer={<span>panel foot</span>} footerMeta="30s">
        body
      </FramePanel>,
    )
    const reveal = () => container.querySelector('[data-slot="frame-panel-footer-reveal"]')
    expect(reveal()?.getAttribute("data-state")).toBe("open")

    rerender(<FramePanel>body</FramePanel>)
    expect(reveal()?.getAttribute("data-state")).toBe("closed")
    expect(reveal()?.className).toContain("grid-rows-[0fr]")
    expect(screen.getByText("panel foot")).toBeTruthy()

    rerender(
      <FramePanel footer={<span>panel foot</span>} footerMeta="30s">
        body
      </FramePanel>,
    )
    expect(reveal()?.getAttribute("data-state")).toBe("open")
  })

  it("exposes token-only variant maps", () => {
    expect(framePanelVariants({})).toContain("rounded-lg")
    expect(framePanelVariants({})).toContain("border-border/35")
    expect(framePanelBodyVariants({ size: "sm" })).toContain("p-3")
  })
})

describe("FramePanelExample", () => {
  it("stays static under prefers-reduced-motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getByText("12 total")).toBeTruthy()
  })

  it("autoplays variant and runs, then hands over to the record action", () => {
    const restore = allowMotion()
    vi.useFakeTimers()
    try {
      const { container } = render(<Example />)
      const stage = container.querySelector("[data-autoplay]") as HTMLElement
      const panel = () => container.querySelector('[data-slot="frame-panel"]')
      expect(stage.getAttribute("data-autoplay")).toBe("on")

      act(() => vi.advanceTimersByTime(2600))
      expect(panel()?.getAttribute("data-variant")).toBe("quiet")
      expect(screen.getByText("13 total")).toBeTruthy()

      act(() => vi.advanceTimersByTime(2600))
      expect(panel()?.getAttribute("data-variant")).toBe("muted")
      expect(screen.getByText("14 total")).toBeTruthy()

      fireEvent.pointerDown(stage)
      expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
      fireEvent.click(screen.getByRole("button", { name: "Record run" }))
      expect(screen.getByText("15 total")).toBeTruthy()

      act(() => vi.advanceTimersByTime(5200))
      expect(panel()?.getAttribute("data-variant")).toBe("muted")
    } finally {
      vi.useRealTimers()
      restore()
    }
  })
})
