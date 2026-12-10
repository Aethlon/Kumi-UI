import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Marquee } from "./marquee"
import Example from "./examples/marquee"

const items = [
  <span key="a">A</span>,
  <span key="b">B</span>,
  <span key="c">C</span>,
]

describe("marquee", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-slot='marquee']")).toBeTruthy()
  })

  it("duplicates the row for a seamless loop and hides the copies", () => {
    const { container } = render(<Marquee items={items} repeat={4} />)
    const root = container.querySelector("[data-slot='marquee']")
    expect(root).toHaveAttribute("data-copies", "4")
    const cells = root?.querySelectorAll("[data-marquee-track] > span")
    expect(cells).toHaveLength(12)
    const firstCopy = Array.from(cells ?? []).slice(0, 3)
    const copies = Array.from(cells ?? []).slice(3)
    firstCopy.forEach((cell) => expect(cell).not.toHaveAttribute("aria-hidden"))
    copies.forEach((cell) => expect(cell).toHaveAttribute("aria-hidden", "true"))
  })

  it("rounds the repeat count up to an even number", () => {
    const { container } = render(<Marquee items={items} repeat={3} />)
    expect(container.querySelector("[data-slot='marquee']")).toHaveAttribute(
      "data-copies",
      "4",
    )
  })

  it("carries duration and direction on the track", () => {
    const { container } = render(
      <Marquee items={items} speed={12} direction="right" />,
    )
    const track = container.querySelector("[data-marquee-track]") as HTMLElement
    expect(track.style.animationDuration).toBe("12s")
    expect(track.style.animationDirection).toBe("reverse")
    expect(container.querySelector("[data-slot='marquee']")).toHaveAttribute(
      "data-direction",
      "right",
    )
  })

  it("names the ticker once when a label is provided", () => {
    const { container } = render(<Marquee items={items} repeat={2} label="Live relays" />)
    const root = container.querySelector("[data-slot='marquee']")
    expect(root).toHaveAttribute("aria-label", "Live relays")
    root
      ?.querySelectorAll("[data-marquee-track] > span")
      .forEach((cell) => expect(cell).toHaveAttribute("aria-hidden", "true"))
  })

  it("can drop the edge fade", () => {
    const { container } = render(<Marquee items={items} fade={false} />)
    const root = container.querySelector("[data-slot='marquee']")
    expect(root).toHaveAttribute("data-fade", "false")
    expect(root?.className).not.toContain("[mask-image")
  })

  it("reports reduced motion without stopping the content from rendering", () => {
    const { container } = render(<Marquee items={items} />)
    const root = container.querySelector("[data-slot='marquee']")
    expect(root).toHaveAttribute("data-motion", "reduced")
    expect(root?.textContent).toBe("ABCABCABCABC")
  })
})
