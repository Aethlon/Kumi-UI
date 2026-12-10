import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { DraftComposer } from "./draft-composer"

function root(container: HTMLElement) {
  return container.querySelector('[data-slot="draft-composer"]')
}

describe("DraftComposer", () => {
  it("starts idle and reports saving while typing", () => {
    const onSaveStateChange = vi.fn()
    const { container } = render(<DraftComposer onSaveStateChange={onSaveStateChange} />)
    expect(root(container)?.getAttribute("data-state")).toBe("idle")
    expect(screen.getByText(/NO CHANGES/)).toBeTruthy()

    fireEvent.change(screen.getByLabelText("Body"), { target: { value: "Release notes draft" } })
    expect(root(container)?.getAttribute("data-state")).toBe("saving")
    expect(screen.getByText(/SAVING/)).toBeTruthy()
    expect(screen.getByText(/SAVING/).className).toContain("s02-reveal")
    expect(container.querySelector(".bg-rx-amber")).toBeTruthy()
    expect(container.querySelector('[class*="s02-breathe"]')).toBeTruthy()
    expect(onSaveStateChange).toHaveBeenCalledWith("saving")
  })

  it("settles to SAVED with a dotmatrix clock and emerald dot after the debounce", async () => {
    const { container } = render(<DraftComposer autosaveMs={50} />)
    fireEvent.change(screen.getByLabelText("Body"), { target: { value: "Release notes" } })
    expect(await screen.findByText(/SAVED \d{2}:\d{2}/, {}, { timeout: 3000 })).toBeTruthy()
    expect(root(container)?.getAttribute("data-state")).toBe("saved")
    expect(container.querySelector(".bg-rx-emerald")).toBeTruthy()
  })

  it("saves trimmed fields and discards back to idle", () => {
    const onSave = vi.fn()
    const onDiscard = vi.fn()
    const { container } = render(<DraftComposer onSave={onSave} onDiscard={onDiscard} />)
    fireEvent.change(screen.getByLabelText("Title"), { target: { value: " Launch notes " } })
    fireEvent.change(screen.getByLabelText("Body"), { target: { value: " Ships Friday. " } })
    fireEvent.click(screen.getByRole("button", { name: /Save draft/ }))
    expect(onSave).toHaveBeenCalledWith({ title: "Launch notes", body: "Ships Friday." })
    expect(root(container)?.getAttribute("data-state")).toBe("saved")

    fireEvent.click(screen.getByRole("button", { name: /Discard/ }))
    expect(onDiscard).toHaveBeenCalledTimes(1)
    expect(root(container)?.getAttribute("data-state")).toBe("idle")
    expect(screen.getByText(/NO CHANGES/)).toBeTruthy()
  })
})
