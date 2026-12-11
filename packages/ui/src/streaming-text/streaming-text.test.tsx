import { fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { StreamingText } from "./streaming-text"
import Example from "./examples/streaming-text"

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

describe("streaming-text", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-slot='streaming-text']")).toBeTruthy()
  })

  it("lands on the full text under reduced motion", () => {
    render(<StreamingText text="Hello there" />)
    const root = screen.getByLabelText("Hello there")
    expect(root).toHaveAttribute("data-slot", "streaming-text")
    expect(root).toHaveAttribute("data-motion", "reduced")
    expect(root).toHaveAttribute("data-complete", "true")
    expect(root.textContent).toBe("Hello there")
    expect(root.querySelector("[data-slot='streaming-cursor']")).toBeNull()
  })

  it("reports the cursor style as state", () => {
    render(<StreamingText text="cursor" cursor="block" />)
    expect(screen.getByLabelText("cursor")).toHaveAttribute("data-cursor", "block")
  })

  it("drops the cursor when it is disabled", () => {
    render(<StreamingText text="quiet" showCursor={false} />)
    expect(screen.getByLabelText("quiet")).toHaveAttribute("data-cursor", "none")
  })

  it("reveals whole words while preserving the source string", () => {
    stubMotionPreference(false)
    render(<StreamingText text="alpha beta" reveal="words" chunk={1} />)
    const root = screen.getByLabelText("alpha beta")
    expect(root).toHaveAttribute("data-reveal", "words")
    expect(root).toHaveAttribute("data-segments", "2")
    expect(root).toHaveAttribute("data-motion", "animated")
    expect(root.textContent).toBe("alpha beta")
  })

  it("keeps the unrevealed remainder in flow so the line reserves its space", () => {
    stubMotionPreference(false)
    render(<StreamingText text="reserved tail" chunk={2} />)
    const root = screen.getByLabelText("reserved tail")
    expect(root.querySelector(".invisible")?.textContent).toBe("reserved tail")
    expect(root.querySelector("[data-newest-chunk]")).toBeNull()
  })

  it("example autoplay is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByText(/streaming · loop/i)).toBeTruthy()
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByText(/streaming · handed over/i)).toBeTruthy()
  })

  it("marks itself paused on pointer enter and focus, resuming on leave and blur", () => {
    render(<StreamingText text="Hold" loop />)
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
