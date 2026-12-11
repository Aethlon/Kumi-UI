import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { RichTextEditor } from "./rich-text-editor"
import Example from "./examples/rich-text-editor"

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

  it("marks the last applied format pressed and reports the word count", () => {
    const { container } = render(<RichTextEditor label="Content" defaultValue="hello world" />)
    const root = container.querySelector('[data-slot="rich-text-editor"]') as HTMLElement
    expect(root.getAttribute("data-word-count")).toBe("2")
    const bold = screen.getByRole("button", { name: "Bold" })
    expect(bold.getAttribute("aria-pressed")).toBe("false")
    expect(bold.className).toContain("min-h-11")
    expect(bold.className).toContain("active:scale-[0.98]")
    ;(screen.getByLabelText("Content") as HTMLTextAreaElement).setSelectionRange(6, 11)
    fireEvent.click(bold)
    expect(bold.getAttribute("aria-pressed")).toBe("true")
    expect(root.getAttribute("data-last-format")).toBe("strong")
  })

  it("clears the pressed format when the user types again", () => {
    render(<RichTextEditor label="Content" defaultValue="hello world" />)
    const field = screen.getByLabelText("Content") as HTMLTextAreaElement
    field.setSelectionRange(6, 11)
    fireEvent.click(screen.getByRole("button", { name: "Bold" }))
    expect(screen.getByRole("button", { name: "Bold" }).getAttribute("aria-pressed")).toBe("true")
    fireEvent.change(field, { target: { value: "hello brave world" } })
    expect(screen.getByRole("button", { name: "Bold" }).getAttribute("aria-pressed")).toBe("false")
  })

  it("renders the living example with an autoplay state", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage).toBeTruthy()
    expect(["on", "static", "paused"]).toContain(stage?.getAttribute("data-autoplay"))
  })
})
