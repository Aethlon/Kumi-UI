import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ContentFrame } from "./content-frame"
import Example from "./examples/content-frame"

describe("ContentFrame", () => {
  it("renders the example with title wired to aria-labelledby", () => {
    const { container } = render(<Example />)
    const frame = container.querySelector('[data-slot="content-frame"]')
    expect(frame?.getAttribute("data-width")).toBe("prose")
    const heading = screen.getByRole("heading", { name: "Relay routing, quietly rebuilt" })
    expect(frame?.getAttribute("aria-labelledby")).toBe(heading.id)
    expect(screen.getByText(/Changelog/i)).toBeTruthy()
  })

  it("starts collapsed and expands from the read-more toggle", () => {
    render(<Example />)
    expect(screen.queryByText(/Expanded sections stay/)).toBeNull()
    const toggle = screen.getByRole("button", { name: "Read more" })
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    fireEvent.click(toggle)
    expect(screen.getByText(/Expanded sections stay/)).toBeTruthy()
    expect(screen.getByRole("button", { name: "Read less" })).toBeTruthy()
  })

  it("renders children immediately when not collapsible", () => {
    render(<ContentFrame title="Note">Body copy</ContentFrame>)
    expect(screen.getByText("Body copy")).toBeTruthy()
    expect(screen.queryByRole("button", { name: /Read/ })).toBeNull()
  })

  it("applies the wide reading width", () => {
    const { container } = render(<ContentFrame width="wide" title="Wide" />)
    const frame = container.querySelector('[data-slot="content-frame"]')
    expect(frame?.className).toContain("max-w-4xl")
  })
})
