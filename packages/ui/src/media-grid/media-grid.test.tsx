import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { MediaGrid } from "./media-grid"
import Example from "./examples/media-grid"

describe("media-grid", () => {
  it("renders a grid of media cards", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="media-grid"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="media-card"]')).toHaveLength(4)
    expect(screen.getByText("Latest uploads")).toBeTruthy()
  })

  it("plays one card at a time", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Play Relay topology/ }))
    expect(screen.getByText(/Playing — Relay topology/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Play Matte surfaces/ }))
    expect(screen.getByRole("button", { name: /Pause Matte surfaces/ })).toBeTruthy()
    expect(screen.getByRole("button", { name: /Play Relay topology/ })).toBeTruthy()
  })

  it("renders an empty state", () => {
    render(<MediaGrid items={[]} />)
    expect(screen.getByText("No media yet")).toBeTruthy()
  })
})
