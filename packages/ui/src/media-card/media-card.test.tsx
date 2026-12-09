import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/media-card"

describe("media-card", () => {
  it("renders thumb, duration badge, title and creator", () => {
    const { container } = render(<Example />)
    expect(container.querySelectorAll('[data-slot="media-card"]')).toHaveLength(2)
    expect(screen.getByText("12:34")).toBeTruthy()
    expect(screen.getByText(/Relay topology/)).toBeTruthy()
    expect(screen.getByText("Kumi Studio")).toBeTruthy()
  })

  it("toggles play state and label", () => {
    render(<Example />)
    const play = screen.getByRole("button", { name: /Play Relay topology/ })
    expect(play.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(play)
    expect(play.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByRole("button", { name: /Pause Relay topology/ })).toBeTruthy()
    expect(screen.getByText(/Playing — Relay topology/)).toBeTruthy()
  })
})
