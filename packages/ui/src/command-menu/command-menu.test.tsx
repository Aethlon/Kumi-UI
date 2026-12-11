/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { CommandMenu } from "./command-menu"
import Example from "./examples/command-menu"

const Story = () => <Example />

const ACTIONS = [
  { id: "gh", label: "Search GitHub pull requests", group: "Tools" as const, shortcut: "⌘1" },
  { id: "lin", label: "Attach Linear issue context", group: "Tools" as const },
  { id: "run", label: "Replay last agent run", group: "Commands" as const },
]


/* jsdom reports prefers-reduced-motion: reduce by default (tests/setup.ts);
   this lets a living-example test observe the motion-allowed loop without
   touching wall-clock timers. */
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

describe("command-menu", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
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

describe("CommandMenu interaction", () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it("marks the clicked command selected and fires onSelect", () => {
    const onSelect = vi.fn()
    render(<CommandMenu actions={ACTIONS} onSelect={onSelect} />)
    const item = screen.getByRole("button", { name: /Attach Linear/i })
    fireEvent.click(item)
    expect(onSelect).toHaveBeenCalledWith("lin")
    expect(item.getAttribute("aria-selected")).toBe("true")
    expect(screen.getByRole("button", { name: /Search GitHub/i }).getAttribute("aria-selected")).toBe(
      "false",
    )
  })

  it("uses 44px rows with eased press/hover states and a brand indicator", () => {
    render(<CommandMenu actions={ACTIONS} />)
    const item = screen.getByRole("button", { name: /Search GitHub/i })
    expect(item.className).toContain("min-h-11")
    expect(item.className).toContain("duration-150")
    expect(item.className).toContain("ease-[var(--ease-snappy)]")
    expect(item.className).toContain("active:scale-[0.98]")
    expect(item.className).toContain("focus-visible:ring-3")
    expect(item.querySelector(".bg-brand")).toBeTruthy()
  })

  it("moves the highlight with ArrowDown and focuses the next command", () => {
    render(<CommandMenu actions={ACTIONS} />)
    const first = screen.getByRole("button", { name: /Search GitHub/i })
    first.focus()
    fireEvent.keyDown(first, { key: "ArrowDown" })
    const second = screen.getByRole("button", { name: /Attach Linear/i })
    expect(second.getAttribute("aria-selected")).toBe("true")
    expect(document.activeElement?.textContent).toContain("Attach Linear")
  })

  it("honors a controlled selectedId", () => {
    render(<CommandMenu actions={ACTIONS} selectedId="run" />)
    expect(screen.getByRole("button", { name: /Replay last agent run/i }).getAttribute("aria-selected")).toBe(
      "true",
    )
  })

  it("living example cycles the highlight every 2.6s", () => {
    vi.useFakeTimers()
    const motionSpy = motionEnabled()
    render(<Example />)
    motionSpy.mockRestore()
    expect(screen.getByText(/HIGHLIGHT \/ GH/)).toBeTruthy()
    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(screen.getByText(/HIGHLIGHT \/ LIN/)).toBeTruthy()
  })
})
