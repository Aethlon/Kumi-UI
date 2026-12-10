import { fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { TextScramble } from "./text-scramble"
import Example from "./examples/text-scramble"

const originalMatchMedia = window.matchMedia

function stubMotionPreference(matches: boolean) {
  window.matchMedia = ((query: string) => ({
    ...originalMatchMedia(query),
    matches: query.includes("prefers-reduced-motion")
      ? matches
      : originalMatchMedia(query).matches,
  })) as typeof window.matchMedia
}

afterEach(() => {
  window.matchMedia = originalMatchMedia
})

describe("text-scramble", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-slot='text-scramble']")).toBeTruthy()
  })

  it("exposes the final text as its accessible name and hides both layers", () => {
    render(<TextScramble text="Agent run initiated" />)
    const root = screen.getByLabelText("Agent run initiated")
    expect(root).toHaveAttribute("data-slot", "text-scramble")
    root.querySelectorAll(":scope > span").forEach((layer) => {
      expect(layer).toHaveAttribute("aria-hidden")
    })
  })

  it("lands on the final state under reduced motion", () => {
    render(<TextScramble text="Settled" />)
    const root = screen.getByLabelText("Settled")
    expect(root).toHaveAttribute("data-motion", "reduced")
    expect(root).toHaveAttribute("data-complete", "true")
    const display = root.querySelector("[data-scramble-display]")
    expect(display?.textContent).toBe("Settled")
    expect(display?.querySelectorAll("[data-resolved]")).toHaveLength("Settled".length)
  })

  it("starts scrambled with the custom glyph alphabet", () => {
    stubMotionPreference(false)
    render(<TextScramble text="abc" characters="X" />)
    const root = screen.getByLabelText("abc")
    expect(root).toHaveAttribute("data-motion", "animated")
    expect(root).not.toHaveAttribute("data-complete")
    const display = root.querySelector("[data-scramble-display]")
    expect(display?.textContent).toBe("XXX")
    expect(display?.querySelector("[data-resolved]")).toBeNull()
  })

  it("keeps whitespace intact and reports the reveal direction", () => {
    stubMotionPreference(false)
    render(<TextScramble text="a b" revealDirection="end" />)
    const root = screen.getByLabelText("a b")
    expect(root).toHaveAttribute("data-reveal", "end")
    expect(root.querySelector("[data-scramble-display]")?.textContent).toMatch(/^.\s.$/)
  })

  it("applies the mono face on request", () => {
    render(<TextScramble text="RELAY-0420" mono />)
    expect(screen.getByLabelText("RELAY-0420").className).toContain("font-dotmatrix")
  })

  it("marks itself paused on pointer enter and focus, resuming on leave and blur", () => {
    render(<TextScramble text="Hold" loop />)
    const root = screen.getByLabelText("Hold")
    fireEvent.mouseEnter(root)
    expect(root).toHaveAttribute("data-paused", "true")
    fireEvent.mouseLeave(root)
    expect(root).not.toHaveAttribute("data-paused")
    fireEvent.focus(root)
    expect(root).toHaveAttribute("data-paused", "true")
    fireEvent.blur(root)
    expect(root).not.toHaveAttribute("data-paused")
  })
})
