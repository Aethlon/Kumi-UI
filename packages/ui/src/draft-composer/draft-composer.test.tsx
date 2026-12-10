import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { DraftComposer } from "./draft-composer"

describe("DraftComposer", () => {
  it("starts idle and reports saving while typing", () => {
    const onSaveStateChange = vi.fn()
    render(<DraftComposer onSaveStateChange={onSaveStateChange} />)
    expect(screen.getByText(/NO CHANGES/)).toBeTruthy()
    fireEvent.change(screen.getByLabelText("Body"), { target: { value: "Release notes draft" } })
    expect(screen.getByText(/SAVING/)).toBeTruthy()
    expect(onSaveStateChange).toHaveBeenCalledWith("saving")
  })

  it("settles to SAVED with a dotmatrix clock after the debounce", async () => {
    render(<DraftComposer autosaveMs={50} />)
    fireEvent.change(screen.getByLabelText("Body"), { target: { value: "Release notes" } })
    expect(await screen.findByText(/SAVED \d{2}:\d{2}/, {}, { timeout: 3000 })).toBeTruthy()
  })

  it("saves trimmed fields and discards back to idle", () => {
    const onSave = vi.fn()
    const onDiscard = vi.fn()
    render(<DraftComposer onSave={onSave} onDiscard={onDiscard} />)
    fireEvent.change(screen.getByLabelText("Title"), { target: { value: " Launch notes " } })
    fireEvent.change(screen.getByLabelText("Body"), { target: { value: " Ships Friday. " } })
    fireEvent.click(screen.getByRole("button", { name: /Save draft/ }))
    expect(onSave).toHaveBeenCalledWith({ title: "Launch notes", body: "Ships Friday." })
    fireEvent.click(screen.getByRole("button", { name: /Discard/ }))
    expect(onDiscard).toHaveBeenCalledTimes(1)
    expect(screen.getByText(/NO CHANGES/)).toBeTruthy()
  })
})
