/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ReactionBar } from "./reaction-bar"
import Example from "./examples/reaction-bar"

const Story = () => <Example />

describe("reaction-bar", () => {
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

describe("ReactionBar", () => {
  it("toggles the pressed state and count on click", () => {
    const onToggle = vi.fn()
    render(
      <ReactionBar
        defaultReactions={[{ emoji: "♥", count: 8, by: ["Maya"] }]}
        onToggle={onToggle}
      />
    )
    const pill = screen.getByRole("button", { name: /reaction, 8 reactions/i })
    expect(pill.getAttribute("aria-pressed")).toBe("false")
    expect(pill.getAttribute("data-active")).toBeNull()
    fireEvent.click(pill)
    expect(onToggle).toHaveBeenCalledWith(
      expect.objectContaining({ count: 9, active: true }),
      expect.anything()
    )
    expect(pill.getAttribute("aria-pressed")).toBe("true")
    expect(pill.getAttribute("data-active")).toBe("true")
    expect(pill.textContent).toContain("9")
  })

  it("pills carry a 44px touch target, press scale, and a keyed count pop", () => {
    const { container } = render(
      <ReactionBar defaultReactions={[{ emoji: "♥", count: 8, active: true }]} />
    )
    const pill = container.querySelector('[data-slot="reaction-bar-pill"]') as HTMLElement
    expect(pill.className).toContain("min-h-11")
    expect(pill.className).toContain("active:scale-[0.98]")
    expect(pill.className).toContain("focus-visible:ring-3")
    expect(pill.className).not.toContain("ease-[var(--ease-spring)]")
    const count = pill.querySelector(".s02-check-pop")
    expect(count?.textContent).toBe("8")
  })

  it("example stays static under reduced motion (jsdom default)", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "static"
    )
    expect(screen.getByRole("button", { name: /♥ reaction, 8 reactions, active/i })).toBeTruthy()
  })

  it("example hands over permanently on the first interaction", () => {
    const original = window.matchMedia
    window.matchMedia = ((query: string) => ({
      ...original(query),
      matches: false,
    })) as typeof window.matchMedia
    try {
      const { container } = render(<Example />)
      const stage = container.querySelector("[data-autoplay]")
      expect(stage?.getAttribute("data-autoplay")).toBe("on")
      fireEvent.mouseEnter(stage as Element)
      expect(stage?.getAttribute("data-autoplay")).toBe("paused")
      fireEvent.pointerDown(stage as Element)
      expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
    } finally {
      window.matchMedia = original
    }
  })
})
