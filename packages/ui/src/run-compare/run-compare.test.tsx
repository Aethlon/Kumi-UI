import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { RunCompare } from "./run-compare"
import { runCompareVariants } from "./run-compare.variants"
import Example from "./examples/run-compare"

const LEFT = { id: "RUN-1", label: "Baseline", steps: 14, tokens: 60000, cost: 0.6, durationSeconds: 120 }
const RIGHT = { id: "RUN-2", label: "Candidate", steps: 12, tokens: 48000, cost: 0.48, durationSeconds: 120 }

describe("RunCompare", () => {
  it("derives rows from side scalars with deltas", () => {
    render(<RunCompare left={LEFT} right={RIGHT} />)
    expect(screen.getByText("RUN-1")).toBeTruthy()
    expect(screen.getByText("RUN-2")).toBeTruthy()
    expect(screen.getByText("48,000")).toBeTruthy()
    expect(screen.getByText("-12,000")).toBeTruthy()
    expect(screen.getByText("3 DIFFS")).toBeTruthy()
  })

  it("highlight checkbox hides and shows delta badges", () => {
    const onHighlightChange = vi.fn()
    render(<RunCompare left={LEFT} right={RIGHT} onHighlightChange={onHighlightChange} />)
    fireEvent.click(screen.getByRole("checkbox", { name: "Highlight differences" }))
    expect(onHighlightChange).toHaveBeenCalledWith(false)
    expect(screen.queryByText("-12,000")).toBeNull()
    fireEvent.click(screen.getByRole("checkbox", { name: "Highlight differences" }))
    expect(screen.getByText("-12,000")).toBeTruthy()
  })

  it("renders explicit rows and the empty state", () => {
    const { rerender } = render(
      <RunCompare left={LEFT} right={RIGHT} rows={[{ label: "Quality", left: "0.91", right: "0.94", delta: "+0.03" }]} />,
    )
    expect(screen.getByText("+0.03")).toBeTruthy()
    rerender(<RunCompare left={{ id: "A", label: "A" }} right={{ id: "B", label: "B" }} />)
    expect(screen.getByText(/No comparable metrics/)).toBeTruthy()
  })

  it("stages rows in and pops delta badges on highlight changes", () => {
    const { container } = render(<RunCompare left={LEFT} right={RIGHT} />)
    const rows = container.querySelectorAll("ol > li")
    expect(rows.length).toBe(4)
    expect(rows[0]?.className).toContain("s02-reveal")
    expect(rows[0]?.className).toContain("motion-reduce:animate-none")
    expect((rows[1] as HTMLElement).style.animationDelay).toBe("30ms")

    const delta = screen.getByText("-12,000")
    expect(delta.className).toContain("s02-pop-in")
    expect(delta.className).toContain("motion-reduce:animate-none")

    fireEvent.click(screen.getByRole("checkbox", { name: "Highlight differences" }))
    fireEvent.click(screen.getByRole("checkbox", { name: "Highlight differences" }))
    expect(screen.getByText("-12,000").className).toContain("s02-pop-in")
    expect(container.querySelector("label")?.className).toContain("min-h-11")
  })

  it("supports the quiet variant and example swaps candidate", () => {
    expect(runCompareVariants({ variant: "quiet" })).toContain("bg-transparent")
    render(<Example />)
    expect(screen.getByText(/RIGHT \/ RUN-0420/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Swap candidate/ }))
    expect(screen.getByText(/RIGHT \/ RUN-0421/)).toBeTruthy()
  })
})
