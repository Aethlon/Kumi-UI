/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { act, render } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { FileIcon } from "./file-icon"
import Example from "./examples/file-icon"

const Story = () => <Example />

describe("file-icon", () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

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

  it("exposes the extension and press-polish transition tokens", () => {
    const { container } = render(<FileIcon filename="settings.tsx" />)
    const icon = container.querySelector('[data-slot="file-icon"]')
    expect(icon?.getAttribute("data-ext")).toBe("tsx")
    expect(icon?.textContent).toBe("TSX")
    expect(icon?.className).toContain("duration-[120ms]")
    expect(icon?.className).toContain("motion-reduce:transition-none")
  })

  it("falls back to the generic tile for unknown extensions", () => {
    const { container } = render(<FileIcon filename="archive.xyz" />)
    const icon = container.querySelector('[data-slot="file-icon"]')
    expect(icon?.getAttribute("data-ext")).toBe("xyz")
    expect(icon?.textContent).toBe("{}")
  })

  it("cycles the highlighted tile in the example loop (fake timers)", () => {
    // tests/setup.ts reports reduced-motion as matching, which correctly
    // disables the loop; opt into motion for this assertion.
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
    vi.useFakeTimers()
    const { container } = render(<Story />)
    const activeText = () =>
      container.querySelector("[data-active]")?.textContent ?? ""
    expect(activeText()).toContain("settings.tsx")
    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(activeText()).toContain("tokens.ts")
  })

  it("stays on the first tile under reduced motion (setup default)", () => {
    vi.useFakeTimers()
    const { container } = render(<Story />)
    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(container.querySelector("[data-active]")?.textContent ?? "").toContain("settings.tsx")
  })
})
