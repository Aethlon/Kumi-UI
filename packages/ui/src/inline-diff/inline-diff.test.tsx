import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { InlineDiff } from "./inline-diff"
import type { InlineDiffSegment } from "./inline-diff"
import Example from "./examples/inline-diff"

function mockMotionAllowed() {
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

const SEGMENTS: InlineDiffSegment[] = [
  { kind: "same", text: "The quick " },
  { kind: "del", text: "brown fox" },
  { kind: "add", text: "red panda" },
  { kind: "same", text: " jumps." },
]

describe("inline-diff", () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it("renders its canonical example with resolvable aria references", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
    for (const element of container.querySelectorAll("[aria-labelledby],[aria-describedby]")) {
      for (const attr of ["aria-labelledby", "aria-describedby"] as const) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          expect(container.querySelector(`#${id}`) ?? document.getElementById(id)).toBeTruthy()
        }
      }
    }
  })

  it("cycles a chunk pending -> accepted -> rejected -> pending", () => {
    const { container } = render(<InlineDiff segments={SEGMENTS} interactive />)
    const root = container.querySelector('[data-slot="inline-diff"]')
    const chunk = screen.getByRole("button", { name: /Accept deletion: brown fox/ })
    expect(chunk.getAttribute("data-state")).toBe("pending")
    expect(root?.getAttribute("data-resolved")).toBe("0")

    fireEvent.click(chunk)
    expect(chunk.getAttribute("data-state")).toBe("accepted")
    expect(chunk.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText(/1\/2 accepted/)).toBeTruthy()
    expect(root?.getAttribute("data-resolved")).toBe("1")

    fireEvent.click(screen.getByRole("button", { name: /Accepted deletion: brown fox/ }))
    expect(chunk.getAttribute("data-state")).toBe("rejected")
    expect(screen.getByText(/0\/2 accepted · 1 resolved/)).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: /Rejected deletion: brown fox/ }))
    expect(chunk.getAttribute("data-state")).toBe("pending")
    expect(root?.getAttribute("data-resolved")).toBe("0")
  })

  it("reset clears resolutions and disables itself when idle", () => {
    render(<InlineDiff segments={SEGMENTS} interactive />)
    const reset = screen.getByRole("button", { name: "Reset" })
    expect(reset).toHaveProperty("disabled", true)
    expect(reset.className).toContain("min-h-11")

    fireEvent.click(screen.getByRole("button", { name: /Accept addition: red panda/ }))
    expect(screen.getByText(/1\/2 accepted/)).toBeTruthy()
    fireEvent.click(reset)
    expect(screen.getByRole("button", { name: /Accept addition: red panda/ })).toBeTruthy()
    expect(screen.getByText(/0\/2 accepted/)).toBeTruthy()
  })

  it("renders non-interactive chunks as plain marked text", () => {
    const { container } = render(<InlineDiff segments={SEGMENTS} />)
    expect(container.querySelectorAll("button")).toHaveLength(0)
    expect(screen.getByText("brown fox")).toBeTruthy()
    expect(screen.getByText("red panda")).toBeTruthy()
  })

  it("living example accepts the first chunk on its 2.6s loop", () => {
    mockMotionAllowed()
    vi.useFakeTimers()
    const { container } = render(<Example />)
    const firstChunk = () =>
      container.querySelectorAll<HTMLButtonElement>("button[data-kind]")[0]
    expect(firstChunk()?.getAttribute("data-state")).toBe("pending")
    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(firstChunk()?.getAttribute("data-state")).toBe("accepted")
  })

  it("living example stays pending under reduced motion (setup default)", () => {
    vi.useFakeTimers()
    const { container } = render(<Example />)
    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(
      container.querySelectorAll<HTMLButtonElement>("button[data-kind]")[0]?.getAttribute("data-state"),
    ).toBe("pending")
  })
})
