import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { TagEditor } from "./tag-editor"

afterEach(cleanup)

describe("TagEditor", () => {
  it("adds a tag on Enter and ignores duplicates", () => {
    const onValueChange = vi.fn()
    render(<TagEditor label="Tags" defaultValue={["alpha"]} onValueChange={onValueChange} />)
    const input = screen.getByLabelText("Tags")
    fireEvent.change(input, { target: { value: "beta" } })
    fireEvent.keyDown(input, { key: "Enter" })
    expect(onValueChange).toHaveBeenCalledWith(["alpha", "beta"])
    fireEvent.change(input, { target: { value: "beta" } })
    fireEvent.keyDown(input, { key: "Enter" })
    expect(onValueChange).toHaveBeenCalledTimes(1)
  })

  it("removes a tag with its chip button", () => {
    const onValueChange = vi.fn()
    render(<TagEditor label="Tags" defaultValue={["alpha", "beta"]} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Remove tag alpha" }))
    expect(onValueChange).toHaveBeenCalledWith(["beta"])
  })

  it("adds a suggestion when clicked", () => {
    const onValueChange = vi.fn()
    render(<TagEditor label="Tags" defaultValue={[]} suggestions={["runtime"]} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Add suggestion runtime" }))
    expect(onValueChange).toHaveBeenCalledWith(["runtime"])
  })

  it("removes the last tag with Backspace on an empty draft", () => {
    const onValueChange = vi.fn()
    render(<TagEditor label="Tags" defaultValue={["alpha"]} onValueChange={onValueChange} />)
    fireEvent.keyDown(screen.getByLabelText("Tags"), { key: "Backspace" })
    expect(onValueChange).toHaveBeenCalledWith([])
  })
})
