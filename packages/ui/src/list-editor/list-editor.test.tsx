import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ListEditor } from "./list-editor"

afterEach(cleanup)

describe("ListEditor", () => {
  it("edits a row and reports the new items", () => {
    const onValueChange = vi.fn()
    render(<ListEditor label="Steps" defaultValue={["one", "two"]} onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText("Steps item 1"), { target: { value: "uno" } })
    expect(onValueChange).toHaveBeenCalledWith(["uno", "two"])
  })

  it("moves a row down with its button", () => {
    const onValueChange = vi.fn()
    render(<ListEditor label="Steps" defaultValue={["one", "two"]} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Move Steps item 1 down" }))
    expect(onValueChange).toHaveBeenCalledWith(["two", "one"])
  })

  it("removes a row and appends a blank row on Add", () => {
    const onValueChange = vi.fn()
    render(<ListEditor label="Steps" defaultValue={["one"]} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Remove Steps item 1" }))
    expect(onValueChange).toHaveBeenCalledWith([])
    fireEvent.click(screen.getByRole("button", { name: "Add item" }))
    expect(onValueChange).toHaveBeenLastCalledWith([""])
  })
})
describe("ListEditor touch and list motion", () => {
  it("stages row entrances and gives row actions 44px touch targets", () => {
    const { container } = render(<ListEditor label="Steps" defaultValue={["one", "two"]} />)
    expect(container.querySelector("ol")?.className).toContain("s02-list-in")
    expect(screen.getByRole("button", { name: "Move Steps item 1 down" }).className).toContain("min-h-11")
    expect(screen.getByRole("button", { name: "Remove Steps item 2" }).className).toContain("min-h-11")
    expect(screen.getByRole("button", { name: "Add item" }).className).toContain("pointer-coarse:min-h-11")
  })

  it("shows the empty state with a printed word when there are no items", () => {
    const { container } = render(<ListEditor label="Steps" defaultValue={[]} />)
    expect(container.querySelector('[data-slot="list-editor-empty"]')).toBeTruthy()
    expect(screen.getByText(/No items yet/)).toBeTruthy()
  })
})
