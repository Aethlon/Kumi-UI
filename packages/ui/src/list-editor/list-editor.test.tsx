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
