import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/asset-card"

describe("asset-card", () => {
  it("renders its canonical example with kind badges and meta", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="asset-card"]')).toBeTruthy()
    expect(screen.getByText("hero-relay.png")).toBeTruthy()
    expect(screen.getByText("IMG")).toBeTruthy()
    expect(screen.getByText("VIDEO")).toBeTruthy()
    expect(screen.getByText(/1920×1080/)).toBeTruthy()
  })

  it("toggles selection through the checkbox", () => {
    render(<Example />)
    const checkbox = screen.getByRole("checkbox", { name: /Select walkthrough/ })
    expect(checkbox.getAttribute("aria-checked")).toBe("false")
    fireEvent.click(checkbox)
    expect(checkbox.getAttribute("aria-checked")).toBe("true")
  })

  it("fires preview and delete actions", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Preview hero-relay/ }))
    expect(screen.getByText(/Previewing hero-relay/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Delete voice-note/ }))
    expect(screen.getByText(/Delete requested for voice-note/)).toBeTruthy()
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
