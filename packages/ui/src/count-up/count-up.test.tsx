import { fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { CountUp } from "./count-up"
import Example from "./examples/count-up"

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

describe("count-up", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelectorAll("[data-slot='count-up']")).toHaveLength(3)
  })

  it("lands on the formatted value under reduced motion", () => {
    render(<CountUp value={1234.5} decimals={1} />)
    const root = screen.getByLabelText("1,234.5")
    expect(root).toHaveAttribute("data-motion", "reduced")
    expect(root).toHaveAttribute("data-complete", "true")
    const layers = Array.from(root.querySelectorAll("[aria-hidden]")).map(
      (layer) => layer.textContent,
    )
    expect(layers).toEqual(["1,234.5", "1,234.5"])
  })

  it("applies prefix, suffix and a custom separator", () => {
    render(<CountUp value={1234} prefix="~" suffix=" ms" separator="." />)
    const root = screen.getByLabelText("~1.234 ms")
    expect(root.querySelector(".invisible")?.textContent).toBe("~1.234 ms")
  })

  it("can disable grouping", () => {
    render(<CountUp value={1234} separator="" />)
    expect(screen.getByLabelText("1234")).toBeTruthy()
  })

  it("renders string values as-is", () => {
    const { container } = render(<CountUp value="840ms" />)
    const root = container.querySelector("[data-slot='count-up']")
    expect(root).toHaveAttribute("data-motion", "static")
    expect(root?.textContent).toBe("840ms")
    expect(root?.getAttribute("aria-label")).toBeNull()
  })

  it("starts at the beginning of the tween while animated", () => {
    stubMotionPreference(false)
    render(<CountUp value={42} />)
    const root = screen.getByLabelText("42")
    expect(root).toHaveAttribute("data-motion", "animated")
    expect(root).not.toHaveAttribute("data-complete")
    expect(root.querySelector(".invisible")?.textContent).toBe("42")
    expect(root.querySelectorAll("[aria-hidden]")[1]?.textContent).toBe("0")
  })

  it("exposes its loop state", () => {
    render(<CountUp value={9} loop />)
    expect(screen.getByLabelText("9")).toHaveAttribute("data-loop", "true")
  })

  it("living example hands over permanently on interaction and stops looping", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage).toHaveAttribute("data-autoplay", "on")
    fireEvent.pointerDown(stage as HTMLElement)
    expect(stage).toHaveAttribute("data-autoplay", "handed-over")
    const roots = container.querySelectorAll("[data-slot='count-up']")
    expect(roots.length).toBe(3)
    roots.forEach((root) => expect(root).not.toHaveAttribute("data-loop"))
  })

  it("marks itself paused on pointer enter and focus, resuming on leave and blur", () => {
    render(<CountUp value={9} loop />)
    const root = screen.getByLabelText("9")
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
