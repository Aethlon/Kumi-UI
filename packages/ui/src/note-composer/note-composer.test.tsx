import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { NoteComposer } from "./note-composer"

describe("NoteComposer", () => {
  it("renders visibility choices with internal selected", () => {
    render(<NoteComposer />)
    expect(screen.getByRole("button", { name: /Internal/ }).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText("ONLY VISIBLE TO YOU AND ADMINS")).toBeTruthy()
  })

  it("submits the note with the chosen visibility", () => {
    const onSubmit = vi.fn()
    render(<NoteComposer onSubmit={onSubmit} />)
    const team = screen.getByRole("button", { name: /Team/ })
    fireEvent.click(team)
    expect(team.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText("VISIBLE TO THE WHOLE TEAM")).toBeTruthy()
    fireEvent.change(screen.getByLabelText("Prompt"), { target: { value: "Escalate to on-call" } })
    fireEvent.click(screen.getByRole("button", { name: "Send message" }))
    expect(onSubmit).toHaveBeenCalledWith({ text: "Escalate to on-call", visibility: "team" })
  })

  it("keeps the footer announcement polite and the text controlled", () => {
    const onValueChange = vi.fn()
    const { rerender } = render(<NoteComposer value="draft" onValueChange={onValueChange} />)
    expect((screen.getByLabelText("Prompt") as HTMLTextAreaElement).value).toBe("draft")
    fireEvent.change(screen.getByLabelText("Prompt"), { target: { value: "draft 2" } })
    expect(onValueChange).toHaveBeenCalledWith("draft 2")
    rerender(<NoteComposer value="draft 2" onValueChange={onValueChange} />)
    expect(screen.getByText("ONLY VISIBLE TO YOU AND ADMINS").parentElement?.getAttribute("aria-live")).toBe("polite")
  })
})
