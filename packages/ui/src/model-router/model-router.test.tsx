import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ModelRouter } from "./model-router"
import Example from "./examples/model-router"

const MODELS = [
  { name: "Mini", share: 0.48, price: "$0.15 / 1M" },
  { name: "Standard", share: 0.34, price: "$1.25 / 1M" },
  { name: "Pro", share: 0.18, price: "$3.75 / 1M" },
]

describe("ModelRouter", () => {
  it("renders the balanced split with a labelled diagram", () => {
    render(<ModelRouter models={MODELS} />)
    expect(screen.getByRole("img")).toBeTruthy()
    expect(screen.getByText(/balanced split/)).toBeTruthy()
    expect(screen.getByText(/Mini 48%/)).toBeTruthy()
  })

  it("recomputes shares when the Quality profile is picked", () => {
    const onProfileChange = vi.fn()
    render(<ModelRouter models={MODELS} onProfileChange={onProfileChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Quality" }))
    expect(onProfileChange).toHaveBeenCalledWith("quality")
    expect(screen.getByText(/quality split/)).toBeTruthy()
    expect(screen.getByText(/Pro 59%/)).toBeTruthy()
  })

  it("front-loads Mini under the Cost profile", () => {
    render(<ModelRouter models={MODELS} />)
    fireEvent.click(screen.getByRole("button", { name: "Cost" }))
    expect(screen.getByText(/cost split/)).toBeTruthy()
    expect(screen.getByText(/Mini 59%/)).toBeTruthy()
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("example profile follows a pointer pick", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Cost" }))
    expect(screen.getByText(/cost split/)).toBeTruthy()
  })
})
