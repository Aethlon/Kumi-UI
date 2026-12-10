import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { FullComposer } from "./full-composer"

describe("FullComposer", () => {
  it("renders title, mode selector and attach control", () => {
    render(<FullComposer />)
    expect(screen.getByText("New prompt")).toBeTruthy()
    expect(screen.getByRole("group", { name: "Agent mode" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Attach a file" })).toBeTruthy()
  })

  it("attaches the next pooled file as a removable chip", async () => {
    render(<FullComposer />)
    fireEvent.click(screen.getByRole("button", { name: "Attach a file" }))
    expect(screen.getByText("brief.md")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Remove brief.md" }))
    await waitFor(() => expect(screen.queryByText("brief.md")).toBeNull())
  })

  it("submits text with the selected mode and attachments", () => {
    const onSubmit = vi.fn()
    render(<FullComposer onSubmit={onSubmit} />)
    fireEvent.click(screen.getByRole("button", { name: "Attach a file" }))
    fireEvent.change(screen.getByLabelText("Prompt"), { target: { value: "ship the composer" } })
    fireEvent.click(screen.getByRole("button", { name: "Send message" }))
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ text: "ship the composer", mode: "agent" }),
    )
    const payload = onSubmit.mock.calls[0][0] as { attachments: { name: string }[] }
    expect(payload.attachments.map((a) => a.name)).toEqual(["brief.md"])
  })
})
