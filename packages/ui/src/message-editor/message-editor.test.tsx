import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { MessageEditor } from "./message-editor"
import Example from "./examples/message-editor"

describe("MessageEditor", () => {
  it("starts saved, then reports unsaved changes after typing", () => {
    const { container } = render(
      <MessageEditor initialValue="Draft reply" onSave={() => undefined} />,
    )
    const status = container.querySelector('[data-slot="message-editor-status"]')
    expect(status?.textContent).toContain("SAVED")
    expect(status?.getAttribute("data-dirty")).toBeNull()

    const textarea = screen.getByLabelText("Edit message")
    fireEvent.change(textarea, { target: { value: "Draft reply, revised" } })
    expect(status?.textContent).toContain("UNSAVED CHANGES")
    expect(status?.getAttribute("data-dirty")).toBe("true")
    expect(textarea.getAttribute("data-dirty")).toBe("true")
    expect(status?.querySelector(".bg-rx-amber")).toBeTruthy()
  })

  it("saves the trimmed value and settles back to Saved from the button", () => {
    const onSave = vi.fn()
    render(<MessageEditor initialValue="Draft" onSave={onSave} />)
    fireEvent.change(screen.getByLabelText("Edit message"), {
      target: { value: "  Polished draft  " },
    })
    fireEvent.click(screen.getByRole("button", { name: "Save" }))
    expect(onSave).toHaveBeenCalledWith("Polished draft")
    expect(screen.getByText("SAVED")).toBeTruthy()
  })

  it("saves with Cmd+Enter and cancels with Escape", () => {
    const onSave = vi.fn()
    const onCancel = vi.fn()
    render(<MessageEditor initialValue="Draft" onSave={onSave} onCancel={onCancel} />)
    const textarea = screen.getByLabelText("Edit message")
    fireEvent.change(textarea, { target: { value: "Keyboard draft" } })
    fireEvent.keyDown(textarea, { key: "Enter", metaKey: true })
    expect(onSave).toHaveBeenCalledWith("Keyboard draft")
    fireEvent.keyDown(textarea, { key: "Escape" })
    expect(onCancel).toHaveBeenCalledTimes(1)
  })

  it("disables Save when the draft trims to empty", () => {
    render(<MessageEditor initialValue="Draft" onSave={() => undefined} />)
    fireEvent.change(screen.getByLabelText("Edit message"), { target: { value: "   " } })
    expect((screen.getByRole("button", { name: "Save" }) as HTMLButtonElement).disabled).toBe(true)
  })

  it("keeps the textarea on the snappy tween, ring-3 focus, and 44px action targets", () => {
    const { container } = render(
      <MessageEditor initialValue="Draft" onSave={() => undefined} onCancel={() => undefined} />,
    )
    const textarea = screen.getByLabelText("Edit message")
    expect(textarea.className).toContain("focus-visible:ring-3")
    expect(textarea.className).toContain("duration-200")
    expect(textarea.className).toContain("motion-reduce:transition-none")
    expect(screen.getByRole("button", { name: "Save" }).className).toContain("min-h-11")
    expect(screen.getByRole("button", { name: "Cancel" }).className).toContain("min-h-11")
    expect(container.querySelector('[data-slot="message-editor"]')?.className).toContain(
      "border-border/35",
    )
  })
})

describe("MessageEditorExample", () => {
  it("renders the editor and hands over on first pointer interaction", () => {
    const { container } = render(<Example />)
    const host = container.firstElementChild as HTMLElement
    expect(screen.getByLabelText("Edit message")).toBeTruthy()
    expect(screen.getByText(/SAVED \/ \d+ CHARS/)).toBeTruthy()
    expect(host.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(host)
    expect(host.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
