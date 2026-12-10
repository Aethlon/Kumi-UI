import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { EditableText } from "./editable-text"

afterEach(cleanup)

describe("EditableText", () => {
  it("click-to-edit saves on Enter and restores focus to the trigger", () => {
    const onSave = vi.fn()
    render(<EditableText defaultValue="Hello" onSave={onSave} />)
    fireEvent.click(screen.getByRole("button", { name: "Edit text: Hello" }))
    const input = screen.getByLabelText("Edit text") as HTMLInputElement
    fireEvent.change(input, { target: { value: "Hello world" } })
    fireEvent.keyDown(input, { key: "Enter" })
    expect(onSave).toHaveBeenCalledWith("Hello world")
    expect(screen.getByRole("button", { name: "Edit text: Hello world" })).toBeTruthy()
  })

  it("cancels on Escape", () => {
    const onSave = vi.fn()
    render(<EditableText defaultValue="Keep me" onSave={onSave} />)
    fireEvent.click(screen.getByRole("button", { name: "Edit text: Keep me" }))
    const input = screen.getByLabelText("Edit text")
    fireEvent.change(input, { target: { value: "Discard" } })
    fireEvent.keyDown(input, { key: "Escape" })
    expect(onSave).not.toHaveBeenCalled()
    expect(screen.getByText("Keep me")).toBeTruthy()
  })

  it("edits multiline text with Ctrl+Enter", () => {
    const onSave = vi.fn()
    render(<EditableText multiline defaultValue="Line one" onSave={onSave} ariaLabel="Edit notes" />)
    fireEvent.click(screen.getByRole("button", { name: "Edit notes" }))
    const area = screen.getByLabelText("Edit notes") as HTMLTextAreaElement
    expect(area.tagName).toBe("TEXTAREA")
    fireEvent.change(area, { target: { value: "Line one\nLine two" } })
    fireEvent.keyDown(area, { key: "Enter", ctrlKey: true })
    expect(onSave).toHaveBeenCalledWith("Line one\nLine two")
  })
})
