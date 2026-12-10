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
    fireEvent.click(screen.getByRole("button", { name: /Team/ }))
    fireEvent.change(screen.getByLabelText("Prompt"), { target: { value: "Escalate to on-call" } })
    fireEvent.click(screen.getByRole("button", { name: "Send message" }))
    expect(onSubmit).toHaveBeenCalledWith({ text: "Escalate to on-call", visibility: "team" })
  })
})
