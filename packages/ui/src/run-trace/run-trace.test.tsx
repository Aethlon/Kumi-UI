import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { RunTrace } from "./run-trace"
import { runTraceVariants } from "./run-trace.variants"
import Example from "./examples/run-trace"

const SPANS = [
  { label: "plan", start: 0, duration: 20, tone: "sky" as const, meta: "2s" },
  { label: "draft", start: 25, duration: 40, tone: "emerald" as const, meta: "$0.02" },
]

describe("RunTrace", () => {
  it("renders span rows and selects on click", () => {
    const onSelect = vi.fn()
    render(<RunTrace spans={SPANS} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /draft/ }))
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ label: "draft" }), 1)
    expect(screen.getByText(/START 25% · DUR 40%/)).toBeTruthy()
  })

  it("shows the empty state", () => {
    render(<RunTrace spans={[]} />)
    expect(screen.getByText(/No spans captured/)).toBeTruthy()
  })

  it("supports the inset variant", () => {
    expect(runTraceVariants({ variant: "inset" })).toContain("bg-muted/35")
    render(<RunTrace variant="quiet" spans={SPANS} />)
    expect(screen.getAllByText("plan").length).toBeGreaterThan(0)
  })

  it("example readout follows selection", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /verify/ }))
    expect(screen.getByText("SELECTED / VERIFY")).toBeTruthy()
  })

  it("grows span bars once on mount with a capped stagger", () => {
    const { container } = render(<RunTrace spans={SPANS} />)
    const section = container.querySelector('[data-slot="run-trace"]') as HTMLElement
    expect(section.getAttribute("data-ready")).toBe("")

    const bars = container.querySelectorAll('button span.relative > span[aria-hidden]')
    expect(bars.length).toBe(2)
    expect((bars[0] as HTMLElement).style.transform).toBe("scaleX(1)")
    expect((bars[1] as HTMLElement).style.transitionDelay).toBe("30ms")
    expect((bars[1] as HTMLElement).className).toContain("motion-reduce:[transition-delay:0ms]")
  })

  it("collapses the detail row on exit without dropping the last selection", () => {
    const { container, rerender } = render(<RunTrace spans={SPANS} />)
    const detail = container.querySelector('[data-slot="run-trace-detail"]') as HTMLElement
    expect(detail.getAttribute("data-open")).toBe("")
    expect(detail.getAttribute("aria-hidden")).toBe("false")

    rerender(<RunTrace spans={[]} />)

    expect(detail.getAttribute("data-open")).toBeNull()
    expect(detail.getAttribute("aria-hidden")).toBe("true")
    expect(detail.className).toContain("grid-rows-[0fr]")
    expect(screen.getByText(/No spans captured/)).toBeTruthy()
    expect(detail.textContent).toContain("plan")
  })
})
