import { act, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SplitDiff } from "./split-diff"
import Example from "./examples/split-diff"

/* jsdom reports prefers-reduced-motion: reduce by default; this helper lets a
   test observe the motion-allowed autoplay states. */
function motionEnabled() {
  return vi.spyOn(window, "matchMedia").mockImplementation(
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
      }) as unknown as MediaQueryList,
  )
}

describe("SplitDiff", () => {
  it("pairs a changed line side by side with before/after panes", () => {
    const { container } = render(
      <SplitDiff
        filename="src/theme.ts"
        oldCode={'export const font = "instrument-sans"\nexport const radius = 8'}
        newCode={'export const font = "inter"\nexport const radius = 8'}
      />,
    )
    expect(container.querySelector('[data-slot="split-diff"]')).toBeTruthy()
    expect(screen.getByText("Before")).toBeTruthy()
    expect(screen.getByText("After")).toBeTruthy()
    expect(screen.getByText('export const font = "instrument-sans"')).toBeTruthy()
    expect(screen.getByText('export const font = "inter"')).toBeTruthy()
    expect(screen.getAllByText("export const radius = 8")).toHaveLength(2)
    expect(container.querySelectorAll('[data-kind="change"]')).toHaveLength(2)
  })

  it("shows pure additions on the after side only", () => {
    const { container } = render(<SplitDiff oldCode="const a = 1" newCode={"const a = 1\nconst b = 2"} />)
    expect(screen.getByText("const b = 2")).toBeTruthy()
    expect(container.querySelector('[data-kind="add"]')).toBeTruthy()
  })

  it("renders an empty state for two empty inputs", () => {
    render(<SplitDiff oldCode="" newCode="" />)
    expect(screen.getByText("No differences.")).toBeTruthy()
  })

  it("treats identical inputs as context only", () => {
    const { container } = render(<SplitDiff oldCode="same" newCode="same" />)
    expect(screen.getByText("+0")).toBeTruthy()
    expect(container.querySelector('[data-kind="change"]')).toBeNull()
  })

  it("exposes addition and removal counts as state", () => {
    const { container } = render(<SplitDiff oldCode={"a\nb"} newCode={"a\nc\nd"} />)
    const root = container.querySelector('[data-slot="split-diff"]')
    expect(root?.getAttribute("data-removals")).toBe("1")
    expect(root?.getAttribute("data-additions")).toBe("2")
  })

  it("living example cycles samples on its autoplay loop", () => {
    vi.useFakeTimers()
    const spy = motionEnabled()
    try {
      render(<Example />)
      expect(screen.getAllByText("src/theme.ts").length).toBeGreaterThan(0)
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getAllByText("src/motion.ts").length).toBeGreaterThan(0)
      expect(screen.queryAllByText("src/theme.ts")).toHaveLength(0)
    } finally {
      spy.mockRestore()
      vi.useRealTimers()
    }
  })
})
