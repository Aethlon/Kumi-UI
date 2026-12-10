import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { MagneticButton } from "./magnetic-button"
import Example from "./examples/magnetic-button"

describe("MagneticButton", () => {
  it("renders a real button with its label", () => {
    const { container } = render(<MagneticButton label="Deploy to grid" />)
    expect(screen.getByRole("button", { name: "Deploy to grid" })).toBeTruthy()
    expect(container.querySelector('[data-slot="magnetic-button"]')).toBeTruthy()
  })

  it("gates the magnet off for reduced motion and touch", () => {
    const { container } = render(<MagneticButton label="Deploy" />)
    // The shared test setup reports prefers-reduced-motion, so the pull is gated.
    expect(
      container.querySelector('[data-slot="magnetic-button"]')?.getAttribute("data-magnetic"),
    ).toBe("off")
  })

  it("keeps the action working while the magnet is gated", () => {
    let clicks = 0
    render(<MagneticButton label="Deploy" onClick={() => (clicks += 1)} />)
    fireEvent.click(screen.getByRole("button", { name: "Deploy" }))
    expect(clicks).toBe(1)
  })
})

describe("MagneticButtonExample", () => {
  it("parks the living example under reduced motion and hands it over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")

    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("counts deploys from the example button", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Deploy to grid" }))
    expect(screen.getByText(/Deploys 01/)).toBeTruthy()
  })
})
