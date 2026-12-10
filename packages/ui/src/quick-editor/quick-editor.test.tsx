import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { QuickEditor } from "./quick-editor"
import Example from "./examples/quick-editor"

describe("quick-editor", () => {
  it("renders the example with its label", () => {
    render(<Example />)
    expect(screen.getByLabelText("Title")).toBeTruthy()
  })

  it("saves on Enter and via the Save button", () => {
    const onSave = vi.fn()
    render(<QuickEditor label="Name" defaultValue="Old" onSave={onSave} />)
    const field = screen.getByLabelText("Name")
    fireEvent.change(field, { target: { value: "New name" } })
    fireEvent.keyDown(field, { key: "Enter" })
    expect(onSave).toHaveBeenCalledWith("New name")

    fireEvent.change(field, { target: { value: "Again" } })
    fireEvent.click(screen.getByRole("button", { name: "Save" }))
    expect(onSave).toHaveBeenCalledWith("Again")
  })

  it("cancels on Escape and disables Save when empty", () => {
    const onCancel = vi.fn()
    render(<QuickEditor label="Name" defaultValue="Keep" onCancel={onCancel} />)
    const field = screen.getByLabelText("Name")
    fireEvent.change(field, { target: { value: "Changed" } })
    fireEvent.keyDown(field, { key: "Escape" })
    expect(onCancel).toHaveBeenCalledTimes(1)
    expect((field as HTMLInputElement).value).toBe("Keep")

    fireEvent.change(field, { target: { value: "   " } })
    expect((screen.getByRole("button", { name: "Save" }) as HTMLButtonElement).disabled).toBe(true)
  })
})
