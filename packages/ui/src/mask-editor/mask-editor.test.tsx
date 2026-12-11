import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { MaskEditor } from "./mask-editor"
import Example from "./examples/mask-editor"

describe("MaskEditor", () => {
  it("renders the example in overlay mode", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-mode="overlay"]')).toBeTruthy()
    expect(screen.getByText(/COVERAGE/)).toBeTruthy()
  })

  it("switches preview mode via the toggle group", () => {
    const { container } = render(<MaskEditor />)
    fireEvent.click(screen.getByRole("button", { name: "Show mask view" }))
    expect(container.querySelector('[data-mode="mask"]')).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Show original view" }))
    expect(container.querySelector('[data-mode="original"]')).toBeTruthy()
  })

  it("hands the example over on a mode pick", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Show mask view" }))
    expect(container.querySelector('[data-mode="mask"]')).toBeTruthy()
    expect(screen.getByText(/MASK ·/)).toBeTruthy()
  })

  it("inverts the mask with the switch", () => {
    render(<MaskEditor />)
    fireEvent.click(screen.getByRole("switch"))
    expect(screen.getAllByText(/INV/).length).toBeGreaterThan(0)
    expect(screen.getByText(/INVERTED/)).toBeTruthy()
  })
})
