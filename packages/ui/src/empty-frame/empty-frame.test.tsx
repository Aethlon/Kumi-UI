import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { EmptyFrame } from "./empty-frame"
import Example from "./examples/empty-frame"

describe("EmptyFrame", () => {
  it("renders its signal label, heading and copy", () => {
    const { container } = render(<EmptyFrame>Nothing here yet.</EmptyFrame>)
    expect(container.querySelector('[data-slot="empty-frame-signal"]')).toBeTruthy()
    expect(screen.getByText("Empty")).toBeTruthy()
    expect(screen.getByText("Nothing here yet")).toBeTruthy()
    expect(screen.getByText("Nothing here yet.")).toBeTruthy()
  })

  it("fires onAction from the built-in action button", () => {
    const onAction = vi.fn()
    render(
      <EmptyFrame onAction={onAction} actionLabel="Create a project">
        Nothing here yet.
      </EmptyFrame>,
    )
    fireEvent.click(screen.getByRole("button", { name: "Create a project" }))
    expect(onAction).toHaveBeenCalledTimes(1)
  })

  it("hands the living example over after an action and counts it", () => {
    const { container } = render(<Example />)
    const stage = container.firstElementChild as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByText("Frame default / Created 00")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Create a project" }))
    expect(screen.getByText("Frame default / Created 01")).toBeTruthy()
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("renders the quiet variant without card chrome", () => {
    const { container } = render(<EmptyFrame variant="quiet">Quiet body</EmptyFrame>)
    const frame = container.querySelector('[data-slot="empty-frame"]') as HTMLElement
    expect(frame.className).toContain("border-border/35")
    expect(frame.className).toContain("bg-transparent")
  })
})
