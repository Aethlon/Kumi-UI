import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { RichTextEditor } from "./rich-text-editor"

afterEach(cleanup)

describe("RichTextEditor", () => {
  it("wraps the selection in a strong tag", () => {
    const onValueChange = vi.fn()
    render(<RichTextEditor label="Content" defaultValue="hello world" onValueChange={onValueChange} />)
    const field = screen.getByLabelText("Content") as HTMLTextAreaElement
    field.setSelectionRange(6, 11)
    fireEvent.click(screen.getByRole("button", { name: "Bold" }))
    expect(onValueChange).toHaveBeenCalledWith("hello <strong>world</strong>")
  })

  it("wraps an empty selection with a paragraph placeholder", () => {
    const onValueChange = vi.fn()
    render(<RichTextEditor label="Content" defaultValue="" onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Paragraph" }))
    expect(onValueChange).toHaveBeenCalledWith("<p>Paragraph text</p>")
  })

  it("inserts a list item and fires onValueChange on typing", () => {
    const onValueChange = vi.fn()
    render(<RichTextEditor label="Content" defaultValue="task" onValueChange={onValueChange} />)
    const field = screen.getByLabelText("Content") as HTMLTextAreaElement
    field.setSelectionRange(0, 4)
    fireEvent.click(screen.getByRole("button", { name: "Bulleted list" }))
    expect(onValueChange).toHaveBeenCalledWith("<ul><li>task</li></ul>")
    fireEvent.change(field, { target: { value: "edited" } })
    expect(onValueChange).toHaveBeenLastCalledWith("edited")
  })
})
