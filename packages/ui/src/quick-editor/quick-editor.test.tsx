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

  it("pops the check on save, colours Save with brand only when ready, and sizes touch targets", () => {
    const { container } = render(<QuickEditor label="Name" defaultValue="Old" />)
    const save = screen.getByRole("button", { name: "Save" })
    expect(save.className).toContain("text-brand")
    expect(save.className).toContain("max-sm:min-h-11")
    expect(container.querySelector('[data-slot="quick-editor"]')?.getAttribute("data-ready")).toBe("true")
    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "New" } })
    fireEvent.click(save)
    expect(save.querySelector(".s02-check-pop")).toBeTruthy()
    expect(screen.getByRole("status")).toBeTruthy()
    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "   " } })
    expect(container.querySelector('[data-slot="quick-editor"]')?.getAttribute("data-ready")).toBeNull()
  })

  it("living example is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    const field = screen.getByLabelText("Title")
    fireEvent.pointerDown(field)
    expect(container.querySelector('[data-autoplay="handed-over"]')).toBeTruthy()
    fireEvent.change(field, { target: { value: "Handwritten title" } })
    fireEvent.click(screen.getByRole("button", { name: "Save" }))
    expect(screen.getByText(/Saved "Handwritten title"/)).toBeTruthy()
  })
})
