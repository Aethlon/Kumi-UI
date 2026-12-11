import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { MarkdownEditor } from "./markdown-editor"

afterEach(cleanup)

describe("MarkdownEditor", () => {
  it("wraps the selection in bold markers", () => {
    const onValueChange = vi.fn()
    render(<MarkdownEditor label="Notes" defaultValue="hello world" onValueChange={onValueChange} />)
    const field = screen.getByLabelText("Notes") as HTMLTextAreaElement
    field.setSelectionRange(0, 5)
    fireEvent.click(screen.getByRole("button", { name: "Bold" }))
    expect(onValueChange).toHaveBeenCalledWith("**hello** world")
  })

  it("prefixes a heading when nothing is selected", () => {
    const onValueChange = vi.fn()
    render(<MarkdownEditor label="Notes" defaultValue="" onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Heading 1" }))
    expect(onValueChange).toHaveBeenCalledWith("# Heading")
  })

  it("inserts a link placeholder", () => {
    const onValueChange = vi.fn()
    render(<MarkdownEditor label="Notes" defaultValue="see docs" onValueChange={onValueChange} />)
    const field = screen.getByLabelText("Notes") as HTMLTextAreaElement
    field.setSelectionRange(4, 8)
    fireEvent.click(screen.getByRole("button", { name: "Link" }))
    expect(onValueChange).toHaveBeenCalledWith("see [docs](https://)")
  })

  it("counts words in the readout", () => {
    render(<MarkdownEditor label="Notes" defaultValue="one two three" />)
    expect(screen.getByText("3 words / 13 chars")).toBeTruthy()
  })
})
describe("MarkdownEditor toolbar touch targets", () => {
  it("gives toolbar buttons pointer-coarse 44px targets and a brand word-count indicator", () => {
    const { container } = render(<MarkdownEditor label="Notes" defaultValue="one two" />)
    expect(screen.getByRole("button", { name: "Bold" }).className).toContain("pointer-coarse:min-h-11")
    expect(screen.getByRole("button", { name: "Link" }).className).toContain("active:scale-[0.98]")
    expect(container.querySelector(".bg-brand")).toBeTruthy()
    expect(screen.getByText("2 words / 7 chars")).toBeTruthy()
  })
})
