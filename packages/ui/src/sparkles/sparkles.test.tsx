import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Sparkles } from "./sparkles"
import Example from "./examples/sparkles"

describe("sparkles", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
  })

  it("keeps the dot field decorative and aria-safe", () => {
    const { container } = render(<Example />)
    const field = container.querySelector('[data-slot="sparkles"] > span[aria-hidden="true"]')
    expect(field).toBeTruthy()
    expect(container.querySelectorAll("[style]").length).toBeGreaterThan(0)
  })

  it("caps the dot count and lays dots out deterministically", () => {
    const { container, rerender } = render(<Sparkles count={100} density={5} />)
    const root = container.querySelector('[data-slot="sparkles"]')
    expect(root?.getAttribute("data-count")).toBe("240")

    const styles = () =>
      Array.from(container.querySelectorAll("[style]")).map((el) => el.getAttribute("style"))
    const first = styles()
    expect(first).toHaveLength(240)
    rerender(<Sparkles count={100} density={5} />)
    expect(styles()).toEqual(first)
  })

  it("renders no dots at zero density", () => {
    const { container } = render(<Sparkles density={0} />)
    expect(container.querySelectorAll("[style]")).toHaveLength(0)
  })

  it("hands its living example over after interaction", () => {
    const { container } = render(<Example />)
    const root = container.querySelector("[data-autoplay]")
    expect(root?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(screen.getByRole("button", { name: "Deploy run" }))
    expect(root?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
