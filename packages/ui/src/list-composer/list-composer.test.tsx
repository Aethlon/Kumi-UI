import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ListComposer } from "./list-composer"
import Example from "./examples/list-composer"

describe("ListComposer", () => {
  it("renders item editors and a labelled draft", () => {
    render(<ListComposer label="Steps" />)
    expect(screen.getByText("Steps")).toBeTruthy()
    expect(screen.getByLabelText("Item 1")).toBeTruthy()
    expect(screen.getByLabelText("Draft")).toBeTruthy()
  })

  it("inserts a numbered list after switching kind", () => {
    const onValueChange = vi.fn()
    render(<ListComposer onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: /numbered/i }))
    fireEvent.change(screen.getByLabelText("Item 1"), { target: { value: "Plan" } })
    fireEvent.click(screen.getByRole("button", { name: /insert list/i }))
    expect(onValueChange).toHaveBeenCalledWith(expect.stringContaining("1. Plan\n2. Second point"))
  })

  it("adds an item on Enter and removes it again", () => {
    render(<ListComposer />)
    fireEvent.keyDown(screen.getByLabelText("Item 2"), { key: "Enter" })
    expect(screen.getByLabelText("Item 3")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Remove item 3" }))
    expect(screen.queryByLabelText("Item 3")).toBeNull()
  })

  it("animates the item count and keeps 44px touch targets", () => {
    render(<ListComposer />)
    const badge = screen.getByText(/2 items/) as HTMLElement
    expect(badge.className).toContain("s02-pop-in")
    expect(screen.getByRole("button", { name: "Remove item 1" }).className).toContain("max-sm:min-w-11")
    expect(screen.getByRole("button", { name: /insert list/i }).className).toContain("max-sm:min-h-11")
    expect(document.querySelector('[data-slot="list-composer"]')?.getAttribute("data-item-count")).toBe("2")
  })

  it("living example marks its autoplay state and hands over on interaction", () => {
    render(<Example />)
    const root = document.querySelector("[data-autoplay]") as HTMLElement
    expect(root.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(root)
    expect(root.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
