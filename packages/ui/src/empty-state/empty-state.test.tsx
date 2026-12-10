import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { EmptyState } from "./empty-state"
import Example from "./examples/empty-state"

describe("EmptyState", () => {
  it("renders its default copy and action", () => {
    render(<EmptyState />)
    expect(screen.getByText("No runs yet")).toBeTruthy()
    expect(screen.getByRole("button", { name: "New agent run" })).toBeTruthy()
  })

  it("fires onAction from the action button", () => {
    const onAction = vi.fn()
    render(<EmptyState onAction={onAction} />)
    fireEvent.click(screen.getByRole("button", { name: "New agent run" }))
    expect(onAction).toHaveBeenCalledTimes(1)
  })

  it("renders the bare variant without card chrome", () => {
    const { container } = render(<EmptyState variant="bare" />)
    const state = container.querySelector('[data-slot="empty-state"]') as HTMLElement
    expect(state.getAttribute("data-variant")).toBe("bare")
    expect(state.className).not.toContain("bg-card")
  })

  it("living example starts static under reduced motion, then hands over", () => {
    const { container } = render(<Example />)
    const stage = container.firstElementChild as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByText(/Queue empty \/ dispatched 00/i)).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "New agent run" }))
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByText(/Queue empty \/ dispatched 01/i)).toBeTruthy()
  })
})
