import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { FileComposer } from "./file-composer"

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

  it("removes a chip through the tray", async () => {
    render(<FileComposer defaultFiles={[{ id: "a", name: "brief.md" }]} />)
    fireEvent.click(screen.getByRole("button", { name: "Remove brief.md" }))
    await waitFor(() => expect(screen.queryByText("brief.md")).toBeNull())
  })
})
