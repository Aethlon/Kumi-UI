/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Bubble, BubbleContent, BubbleReactions } from "./bubble"
import Example from "./examples/bubble"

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

describe("bubble", () => {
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

  it("reaction buttons carry a 44px touch target and a focus ring", () => {
    const { container } = render(
      <Bubble>
        <BubbleContent>Ship it</BubbleContent>
        <BubbleReactions>
          <button type="button" aria-label="Check reaction">
            ✓
          </button>
        </BubbleReactions>
      </Bubble>,
    )
    expect(screen.getByRole("button", { name: "Check reaction" })).toBeTruthy()
    const reactions = container.querySelector('[data-slot="bubble-reactions"]')
    expect(reactions?.className).toContain("[&_button]:min-h-11")
    expect(reactions?.className).toContain("[&_button]:focus-visible:ring-3")
    expect(reactions?.className).toContain("[&_button]:focus-visible:ring-ring/50")
  })

  it("bubble content tweens its colors on variant change", () => {
    const { container, rerender } = render(
      <Bubble variant="secondary">
        <BubbleContent>Queued</BubbleContent>
      </Bubble>,
    )
    const content = container.querySelector('[data-slot="bubble-content"]')
    expect(content?.className).toContain("transition-[background-color,color]")
    expect(content?.className).toContain("motion-reduce:transition-none")
    rerender(
      <Bubble variant="default">
        <BubbleContent>Queued</BubbleContent>
      </Bubble>,
    )
    expect(container.querySelector('[data-slot="bubble"]')?.getAttribute("data-variant")).toBe("default")
  })
})

describe("BubbleExample living loop", () => {
  it("streams in the next bubble on the next step", () => {
    motionEnabled()
    vi.useFakeTimers()
    const { container } = render(<Story />)
    expect(container.querySelectorAll('[data-slot="bubble"]').length).toBe(1)

    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(container.querySelectorAll('[data-slot="bubble"]').length).toBe(2)
    expect(screen.getByText("Mirror it to the archive.")).toBeTruthy()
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
