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

  it("always shows the pencil affordance (never hover-only) on a 44px trigger", () => {
    render(<EditableText defaultValue="Hello" />)
    const trigger = screen.getByRole("button", { name: "Edit text: Hello" })
    expect(trigger.className).toContain("min-h-11")
    expect(trigger.className).toContain("active:scale-[0.99]")
    expect(trigger.innerHTML).toContain("opacity-70")
    expect(trigger.innerHTML).not.toContain("opacity-0 ")
    expect(trigger.innerHTML).toContain("group-hover:opacity-100")
    expect(trigger.innerHTML).toContain("group-focus-within:opacity-100")
  })

  it("stages the editor surface with an eased pop-in and 44px Save/Cancel targets", () => {
    const { container } = render(<EditableText defaultValue="Hello" />)
    fireEvent.click(screen.getByRole("button", { name: "Edit text: Hello" }))
    const editor = container.querySelector('[data-slot="editable-text"] > div') as HTMLElement
    expect(editor.className).toContain("s02-pop-in")
    expect(editor.className).toContain("motion-reduce:animate-none")
    expect(editor.getAttribute("data-open")).toBe("true")
    const save = screen.getByRole("button", { name: "Save" })
    const cancel = screen.getByRole("button", { name: "Cancel" })
    expect(save.className).toContain("min-h-11")
    expect(cancel.className).toContain("min-h-11")
  })
})
