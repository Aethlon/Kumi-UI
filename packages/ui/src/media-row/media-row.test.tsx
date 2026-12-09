import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { MediaRow } from "./media-row"
import Example from "./examples/media-row"

describe("media-row", () => {
  it("renders a horizontal row of media cards with arrows", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="media-row"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="media-card"]')).toHaveLength(5)
    expect(screen.getByRole("button", { name: "Scroll media forward" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Scroll media back" })).toBeTruthy()
  })

  it("arrow buttons do not throw in jsdom", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Scroll media forward" }))
  })

  it("plays a single card in the row", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Play Tokens that scale/ }))
    expect(screen.getByText(/Playing — Tokens that scale/)).toBeTruthy()
  })

  it("renders an empty state", () => {
    render(<MediaRow items={[]} />)
    expect(screen.getByText("No media yet")).toBeTruthy()
  })
})
