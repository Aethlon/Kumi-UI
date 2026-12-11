/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Dock } from "./dock"
import Example from "./examples/dock"

const Story = () => <Example />

const ITEMS = [
  { id: "home", label: "Home", icon: <span>H</span> },
  { id: "search", label: "Search runs", icon: <span>S</span> },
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

describe("dock", () => {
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

describe("Dock interaction", () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it("marks the clicked item current and fires onSelect", () => {
    const onSelect = vi.fn()
    render(<Dock items={ITEMS} onSelect={onSelect} />)
    const search = screen.getByRole("button", { name: "Search runs" })
    fireEvent.click(search)
    expect(onSelect).toHaveBeenCalledWith("search")
    expect(search.getAttribute("aria-current")).toBe("true")
    expect(screen.getByRole("button", { name: "Home" }).getAttribute("aria-current")).toBeNull()
  })

  it("honors a controlled selectedId with a brand dot", () => {
    const { container } = render(<Dock items={ITEMS} selectedId="home" />)
    expect(screen.getByRole("button", { name: "Home" }).getAttribute("aria-current")).toBe("true")
    expect(container.querySelector(".bg-brand")).toBeTruthy()
  })

  it("magnifies with an eased smooth tween, not a spring, on 44px targets", () => {
    render(<Dock items={ITEMS} />)
    const home = screen.getByRole("button", { name: "Home" })
    expect(home.className).toContain("size-11")
    expect(home.className).toContain("ease-[var(--ease-smooth)]")
    expect(home.className).not.toContain("ease-spring")
    expect(home.className).toContain("focus-visible:ring-3")
  })

  it("living example cycles the active item every 2.6s", () => {
    vi.useFakeTimers()
    const motionSpy = motionEnabled()
    render(<Example />)
    motionSpy.mockRestore()
    expect(screen.getByText("ACTIVE / HOME")).toBeTruthy()
    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(screen.getByText("ACTIVE / SEARCH RUNS")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Search runs" }).getAttribute("aria-current")).toBe(
      "true",
    )
  })
})
