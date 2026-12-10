import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { HeroBand } from "./hero-band"
import Example from "./examples/hero-band"

describe("HeroBand", () => {
  it("renders the example headline with its accent word", () => {
    const { container } = render(<Example />)
    const band = container.querySelector('[data-slot="hero-band"]')
    expect(band?.getAttribute("data-align")).toBe("left")
    const heading = screen.getByRole("heading", { name: /Calm surfaces for loud systems/ })
    expect(heading.tagName).toBe("H1")
    expect(screen.getByText(/loud systems/)).toBeTruthy()
    expect(screen.getByText(/Kumi \/ Core/i)).toBeTruthy()
    expect(container.querySelector('[data-slot="hero-band-media"]')?.textContent).toContain("LIVE")
  })

  it("centers the band and responds to the primary action", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Center" }))
    const band = container.querySelector('[data-slot="hero-band"]')
    expect(band?.getAttribute("data-align")).toBe("center")

    fireEvent.click(screen.getByRole("button", { name: /Start exploring/ }))
    expect(screen.getByRole("button", { name: /Exploring/ })).toBeTruthy()
  })

  it("supports an h2 heading level", () => {
    render(<HeroBand headingLevel={2} title="Section hero" />)
    expect(screen.getByRole("heading", { name: "Section hero", level: 2 })).toBeTruthy()
  })

  it("stays flat: no gradient utilities on the band", () => {
    const { container } = render(<HeroBand title="Flat" />)
    const band = container.querySelector('[data-slot="hero-band"]')
    expect(band?.className).not.toContain("gradient")
  })
})
