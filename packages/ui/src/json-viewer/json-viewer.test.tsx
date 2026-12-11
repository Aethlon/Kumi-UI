/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { JsonViewer } from "./json-viewer"
import Example from "./examples/json-viewer"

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

const Story = () => <Example />

describe("json-viewer", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("stages the collapse reveal and reports aria-expanded", () => {
    const { container } = render(<JsonViewer data={{ a: 1 }} />)
    const toggle = screen.getByRole("button")
    expect(toggle.getAttribute("aria-expanded")).toBe("true")
    expect(toggle.className).toContain("focus-visible:ring-3")
    fireEvent.click(toggle)
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    expect(
      [...container.querySelectorAll("span")].some((el) =>
        el.className.includes("[grid-template-rows:0fr]"),
      ),
    ).toBe(true)
    fireEvent.click(toggle)
    expect(toggle.getAttribute("aria-expanded")).toBe("true")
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

  describe("living example", () => {
    afterEach(() => {
      vi.useRealTimers()
      vi.restoreAllMocks()
    })

    it("collapses and re-expands the root on its 2.6s loop", () => {
      mockMotionAllowed()
      vi.useFakeTimers()
      render(<Example />)
      const root = screen.getAllByRole("button")[0] as HTMLElement
      expect(root.getAttribute("aria-expanded")).toBe("true")
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(root.getAttribute("aria-expanded")).toBe("false")
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(root.getAttribute("aria-expanded")).toBe("true")
    })
  })
})
