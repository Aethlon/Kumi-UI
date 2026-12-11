/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { act, fireEvent, render } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import Example from "./examples/ai-answer"

/* jsdom reports prefers-reduced-motion: reduce by default (tests/setup.ts),
   which parks every autoplay loop; this helper observes the motion-allowed
   states instead. */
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


const Story = () => <Example />

afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe("ai-answer", () => {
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

describe("AiAnswerExample living loop", () => {
  it("starts streaming and finishes with sources on the next step", () => {
    motionEnabled()
    vi.useFakeTimers()
    const { container } = render(<Story />)
    const root = container.querySelector('[data-slot="ai-answer"]')
    expect(root?.getAttribute("data-streaming")).toBe("true")
    expect(container.querySelector('[data-slot="ai-answer-sources"]')).toBeNull()

    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(root?.getAttribute("data-streaming")).toBeNull()
    expect(container.querySelector('[data-slot="ai-answer-sources"]')).toBeTruthy()
  })

  it("hands over permanently on the first pointer interaction", () => {
    motionEnabled()
    const { container } = render(<Story />)
    const host = container.querySelector("[data-autoplay]")
    expect(host?.getAttribute("data-autoplay")).toBe("on")
    fireEvent.pointerDown(host as Element)
    expect(host?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
