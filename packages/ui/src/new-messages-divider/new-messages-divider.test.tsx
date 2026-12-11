import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { NewMessagesDivider } from "./new-messages-divider"
import Example from "./examples/new-messages-divider"

describe("NewMessagesDivider", () => {
  it("renders the default label as a separator", () => {
    render(<NewMessagesDivider />)
    expect(screen.getByRole("separator", { name: /new messages/i })).toBeTruthy()
    expect(screen.getByText("New messages")).toBeTruthy()
  })

  it("shows the unread count in the pill and the separator label", () => {
    render(<NewMessagesDivider count={4} />)
    expect(screen.getByText("4")).toBeTruthy()
    expect(screen.getByRole("separator", { name: /4 unread/i })).toBeTruthy()
  })

  it("caps the count at 99+ and lets children override the label", () => {
    render(<NewMessagesDivider count={140}>While you were away</NewMessagesDivider>)
    expect(screen.getByText("While you were away")).toBeTruthy()
    expect(screen.getByText("99+")).toBeTruthy()
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<NewMessagesDivider />)
    expect(container.querySelector('[data-slot="new-messages-divider"]')).toBeTruthy()
  })

  it("keys the count badge so a new count settles in instead of snapping", () => {
    const { container, rerender } = render(<NewMessagesDivider count={2} />)
    const first = screen.getByText("2")
    expect(first.className).toContain("s02-item-in")
    expect(container.querySelector('[data-slot="new-messages-divider"]')?.getAttribute("data-count")).toBe("2")
    rerender(<NewMessagesDivider count={3} />)
    expect(screen.getByText("3")).toBeTruthy()
    expect(screen.getByText("3")).not.toBe(first)
    expect(container.querySelector('[data-slot="new-messages-divider"]')?.getAttribute("data-count")).toBe("3")
  })

  it("example shows the divider in a thread and stays static under reduced motion", () => {
    const { container } = render(<Example />)
    expect(screen.getByText(/2 unread below the divider/)).toBeTruthy()
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(container.querySelector("[data-autoplay]") as Element)
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
