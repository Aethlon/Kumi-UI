/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { CommandTrigger } from "./command-trigger"
import Example from "./examples/command-trigger"

const Story = () => <Example />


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

describe("command-trigger", () => {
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

describe("CommandTrigger interaction", () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it("is a 44px pressable trigger exposing collapsed state", () => {
    render(
      <CommandTrigger placeholder="Search…">
        <span>Palette</span>
      </CommandTrigger>,
    )
    const trigger = screen.getByRole("button", { name: "Open command palette" })
    expect(trigger.getAttribute("aria-haspopup")).toBe("dialog")
    expect(trigger.getAttribute("aria-expanded")).toBe("false")
    expect(trigger.className).toContain("min-h-11")
    expect(trigger.className).toContain("active:scale-[0.98]")
    expect(trigger.className).toContain("hover:bg-accent/60")
    expect(trigger.className).toContain("focus-visible:ring-3")
  })

  it("reports open through onOpenChange when clicked", () => {
    const onOpenChange = vi.fn()
    render(
      <CommandTrigger placeholder="Search…" onOpenChange={onOpenChange}>
        <span>Palette</span>
      </CommandTrigger>,
    )
    fireEvent.click(screen.getByRole("button", { name: "Open command palette" }))
    expect(onOpenChange).toHaveBeenCalledWith(true)
  })

  it("living example rotates the placeholder every 2.6s", () => {
    vi.useFakeTimers()
    const motionSpy = motionEnabled()
    render(<Example />)
    motionSpy.mockRestore()
    expect(screen.getByRole("button", { name: "Open command palette" }).textContent).toContain(
      "Search commands…",
    )
    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(screen.getByRole("button", { name: "Open command palette" }).textContent).toContain(
      "Deploy relay…",
    )
  })
})
