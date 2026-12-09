/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import Example from "./examples/flip-card"
import { FlipCard } from "./flip-card"

const Story = () => <Example />

describe("flip-card", () => {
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

/* Interaction contract: hover flips only on fine pointers; on touch the
   tap (click) toggles because a tap's synthetic mouseenter must not fight
   the click. Keyboard always toggles. */
describe("flip-card interactions", () => {
  const originalMatchMedia = window.matchMedia

  function stubHoverFine(fine: boolean) {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      configurable: true,
      value: (query: string) => ({
        matches: query.includes("(hover: hover)") ? fine : query.includes("prefers-reduced-motion"),
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(() => false),
      }),
    })
  }

  afterEach(() => {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      configurable: true,
      value: originalMatchMedia,
    })
  })

  function renderCard() {
    render(<FlipCard front={<p>Front</p>} back={<p>Back</p>} />)
    return screen.getByRole("button")
  }

  it("flips on hover and ignores click with a fine pointer", () => {
    stubHoverFine(true)
    const card = renderCard()

    fireEvent.mouseEnter(card)
    expect(card).toHaveAttribute("aria-pressed", "true")

    fireEvent.click(card)
    expect(card).toHaveAttribute("aria-pressed", "true")

    fireEvent.mouseLeave(card)
    expect(card).toHaveAttribute("aria-pressed", "false")
  })

  it("toggles on tap and ignores hover without a fine pointer", () => {
    stubHoverFine(false)
    const card = renderCard()

    fireEvent.mouseEnter(card)
    expect(card).toHaveAttribute("aria-pressed", "false")

    fireEvent.click(card)
    expect(card).toHaveAttribute("aria-pressed", "true")

    fireEvent.click(card)
    expect(card).toHaveAttribute("aria-pressed", "false")
  })

  it("syncs face visibility with the flipped state", () => {
    stubHoverFine(false)
    const card = renderCard()
    const [frontFace, backFace] = card.firstElementChild?.children ?? []

    // Front shows immediately; back stays hidden until the flip midpoint.
    expect(frontFace).toHaveClass("visible")
    expect(backFace).toHaveClass("invisible")

    fireEvent.click(card)
    expect(frontFace).toHaveClass("invisible")
    expect(backFace).toHaveClass("visible")

    fireEvent.click(card)
    expect(frontFace).toHaveClass("visible")
    expect(backFace).toHaveClass("invisible")
  })

  it("toggles with Enter and Space regardless of pointer", () => {
    stubHoverFine(false)
    const card = renderCard()

    fireEvent.keyDown(card, { key: " " })
    expect(card).toHaveAttribute("aria-pressed", "true")

    fireEvent.keyDown(card, { key: "Enter" })
    expect(card).toHaveAttribute("aria-pressed", "false")
  })
})
