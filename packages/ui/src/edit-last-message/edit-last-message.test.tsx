import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { EditLastMessage } from "./edit-last-message"
import Example from "./examples/edit-last-message"

describe("edit-last-message", () => {
  it("renders the example message", () => {
    render(<Example />)
    expect(screen.getAllByText(/Deploy at noon/).length).toBeGreaterThanOrEqual(1)
  })

  it("edits, saves on Enter, and marks edited", () => {
    const onSave = vi.fn()
    render(<EditLastMessage defaultMessage="Original" onSave={onSave} />)
    fireEvent.click(screen.getByRole("button", { name: "Edit last message" }))
    const field = screen.getByLabelText("Edit last message")
    fireEvent.change(field, { target: { value: "Revised text" } })
    fireEvent.keyDown(field, { key: "Enter" })
    expect(onSave).toHaveBeenCalledWith("Revised text")
    expect(screen.getByText("Revised text")).toBeTruthy()
    expect(screen.getByText("edited")).toBeTruthy()
  })

  it("cancels on Escape without saving", () => {
    const onSave = vi.fn()
    const onCancel = vi.fn()
    render(<EditLastMessage defaultMessage="Keep me" onSave={onSave} onCancel={onCancel} />)
    fireEvent.click(screen.getByRole("button", { name: "Edit last message" }))
    const field = screen.getByLabelText("Edit last message")
    fireEvent.change(field, { target: { value: "Discard this" } })
    fireEvent.keyDown(field, { key: "Escape" })
    expect(onCancel).toHaveBeenCalledTimes(1)
    expect(onSave).not.toHaveBeenCalled()
    expect(screen.getByText("Keep me")).toBeTruthy()
  })

  it("swaps display and editing states with staged reveal classes", () => {
    const { container } = render(<EditLastMessage defaultMessage="Original" />)
    const root = () => container.querySelector('[data-slot="edit-last-message"]')

    expect(root()?.getAttribute("data-state")).toBe("display")
    expect(container.querySelector('[class*="motion-reduce:transition-none"]')).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Edit last message" }))
    expect(root()?.getAttribute("data-state")).toBe("editing")
    expect(root()?.className).toContain("s02-reveal")
    expect(screen.getByText(/Enter save/)).toBeTruthy()
  })

  it("marks the edited badge with an amber dot after saving", () => {
    const { container } = render(<EditLastMessage defaultMessage="Original" onSave={() => {}} />)
    fireEvent.click(screen.getByRole("button", { name: "Edit last message" }))
    fireEvent.change(screen.getByLabelText("Edit last message"), { target: { value: "Revised" } })
    fireEvent.keyDown(screen.getByLabelText("Edit last message"), { key: "Enter" })
    expect(screen.getByText("edited")).toBeTruthy()
    expect(container.querySelector(".bg-rx-amber")).toBeTruthy()
  })
})
