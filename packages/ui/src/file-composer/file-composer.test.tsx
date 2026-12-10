import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { FileComposer } from "./file-composer"
import Example from "./examples/file-composer"

describe("FileComposer", () => {
  it("shows the drop hint when empty and attaches pooled files", () => {
    render(<FileComposer />)
    expect(screen.getByText(/DROP FILES HERE/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Attach/ }))
    expect(screen.getByText("brief.md")).toBeTruthy()
    expect(screen.getByText(/1 FILE ATTACHED/)).toBeTruthy()
  })

  it("submits prompt text with attached files", () => {
    const onSubmit = vi.fn()
    render(<FileComposer onSubmit={onSubmit} />)
    fireEvent.click(screen.getByRole("button", { name: /Attach/ }))
    fireEvent.change(screen.getByLabelText("Prompt"), { target: { value: "summarise the brief" } })
    fireEvent.click(screen.getByRole("button", { name: "Send message" }))
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ text: "summarise the brief" }),
    )
    const payload = onSubmit.mock.calls[0][0] as { files: { name: string }[] }
    expect(payload.files.map((f) => f.name)).toEqual(["brief.md"])
  })

  it("reports dropped browser files", () => {
    const onFilesDropped = vi.fn()
    render(<FileComposer onFilesDropped={onFilesDropped} />)
    const file = new File(["x"], "notes.txt", { type: "text/plain" })
    fireEvent.drop(screen.getByText(/DROP FILES HERE/).closest("[data-slot='file-composer']") as Element, {
      dataTransfer: { files: [file] },
    })
    expect(onFilesDropped).toHaveBeenCalledWith([file])
  })

  it("reveals a printed drop state while dragging, with a 44px attach target", () => {
    render(<FileComposer />)
    const root = screen.getByText(/DROP FILES HERE/).closest("[data-slot='file-composer']") as HTMLElement
    expect(screen.getByRole("button", { name: /Attach/ }).className).toContain("min-h-11")
    fireEvent.dragOver(root)
    expect(root.getAttribute("data-dragging")).toBe("true")
    expect(screen.getByText("RELEASE TO ATTACH FILES")).toBeTruthy()
    expect(root.className).toContain("border-color")
    fireEvent.dragLeave(root)
    expect(root.getAttribute("data-dragging")).toBeNull()
  })

  it("announces the attached count in the footer", () => {
    render(<FileComposer defaultFiles={[{ id: "a", name: "brief.md" }]} />)
    const footer = screen.getByText(/1 FILE ATTACHED/).parentElement as HTMLElement
    expect(footer.getAttribute("data-file-count")).toBe("1")
    expect(footer.getAttribute("aria-live")).toBe("polite")
    expect(screen.getByText(/1 FILE ATTACHED/).className).toContain("s02-pop-in")
    const hint = document.querySelector('[data-slot="file-composer-hint"]') as HTMLElement
    expect(hint.getAttribute("data-visible")).toBeNull()
    expect(hint.className).toContain("[grid-template-rows:0fr]")
  })

  it("living example marks its autoplay state and hands over on interaction", () => {
    render(<Example />)
    const root = document.querySelector("[data-autoplay]") as HTMLElement
    expect(root.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(root)
    expect(root.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("removes a chip through the tray", async () => {
    render(<FileComposer defaultFiles={[{ id: "a", name: "brief.md" }]} />)
    fireEvent.click(screen.getByRole("button", { name: "Remove brief.md" }))
    await waitFor(() => expect(screen.queryByText("brief.md")).toBeNull())
  })
})
