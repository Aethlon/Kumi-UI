import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { InlineEdit } from "./inline-edit"

afterEach(cleanup)

describe("InlineEdit", () => {
  it("click-to-edit saves on Enter", () => {
    const onSave = vi.fn()
    render(<InlineEdit label="Title" defaultValue="Launch" onSave={onSave} />)
    fireEvent.click(screen.getByRole("button", { name: /Launch/ }))
    const input = screen.getByLabelText("Title") as HTMLInputElement
    expect(input.value).toBe("Launch")
    expect(document.activeElement).toBe(input)
    fireEvent.change(input, { target: { value: "Ship it" } })
    fireEvent.keyDown(input, { key: "Enter" })
    expect(onSave).toHaveBeenCalledWith("Ship it")
    expect(screen.getByRole("button", { name: /Ship it/ })).toBeTruthy()
  })

  it("cancels on Escape without saving", () => {
    const onSave = vi.fn()
    render(<InlineEdit label="Title" defaultValue="Launch" onSave={onSave} />)
    fireEvent.click(screen.getByRole("button", { name: /Launch/ }))
    const input = screen.getByLabelText("Title")
    fireEvent.change(input, { target: { value: "Discard me" } })
    fireEvent.keyDown(input, { key: "Escape" })
    expect(onSave).not.toHaveBeenCalled()
    expect(screen.getByRole("button", { name: /Launch/ })).toBeTruthy()
  })

  it("shows the placeholder when empty and respects disabled", () => {
    render(<InlineEdit label="Owner" placeholder="Assign an owner" />)
    expect(screen.getByRole("button", { name: /Assign an owner/ })).toBeTruthy()

    render(<InlineEdit label="Locked" defaultValue="Fixed" disabled />)
    const locked = screen.getAllByRole("button").pop() as HTMLButtonElement
    expect(locked.disabled).toBe(true)
  })
})
