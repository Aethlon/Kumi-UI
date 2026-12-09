import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/video-card"

describe("video-card", () => {
  it("renders progress, watched badge and remaining time", () => {
    const { container } = render(<Example />)
    expect(container.querySelectorAll('[data-slot="video-card"]')).toHaveLength(3)
    expect(screen.getAllByText(/64% watched/i).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/4:31 left/i).length).toBeGreaterThan(0)
    expect(screen.getByText("Watched")).toBeTruthy()
    expect(container.querySelector('[data-slot="progress"]')).toBeTruthy()
  })

  it("toggles play and advances progress from the example", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Play Relay topology/ }))
    expect(screen.getByText(/Playing — Relay topology/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Advance progress" }))
    expect(screen.getAllByText(/82% watched/i).length).toBeGreaterThan(0)
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Example />)
    for (const element of container.querySelectorAll("[aria-labelledby],[aria-describedby]")) {
      for (const attr of ["aria-labelledby", "aria-describedby"] as const) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          expect(document.getElementById(id), `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })
})
