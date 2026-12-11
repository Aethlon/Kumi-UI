import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { InlineSelect } from "./inline-select"
import Example from "./examples/inline-select"

const options = [
  { value: "low", label: "Low" },
  { value: "normal", label: "Normal" },
  { value: "high", label: "High" },
]

afterEach(cleanup)

describe("InlineSelect", () => {
  it("click-to-edit commits the chosen option on Enter", () => {
    const onSave = vi.fn()
    render(<InlineSelect label="Priority" options={options} defaultValue="normal" onSave={onSave} />)
    fireEvent.click(screen.getByRole("button", { name: /Normal/ }))
    const select = screen.getByLabelText("Priority") as HTMLSelectElement
    expect(select.value).toBe("normal")
    fireEvent.change(select, { target: { value: "high" } })
    expect(onSave).not.toHaveBeenCalled()
    fireEvent.keyDown(select, { key: "Enter" })
    expect(onSave).toHaveBeenCalledWith("high")
    expect(screen.getByRole("button", { name: /High/ })).toBeTruthy()
  })

  it("gives the trigger and edit controls 44px touch targets and marks the editing state", () => {
    const { container } = render(<InlineSelect label="Priority" options={options} defaultValue="normal" />)
    const root = container.querySelector('[data-slot="inline-select"]') as HTMLElement
    const trigger = screen.getByRole("button", { name: /Normal/ })
    expect(trigger.className).toContain("min-h-11")
    expect(trigger.className).toContain("active:scale-[0.98]")
    expect(root.getAttribute("data-editing")).toBeNull()

    fireEvent.click(trigger)
    expect(root.getAttribute("data-editing")).toBe("true")
    const select = screen.getByLabelText("Priority") as HTMLSelectElement
    expect(select.className).toContain("min-h-11")
    expect(select.parentElement?.className).toContain("s02-dialog-in")
    expect(screen.getByRole("button", { name: "Save" }).className).toContain("min-h-11")
    expect(screen.getByRole("button", { name: "Cancel" }).className).toContain("min-h-11")
  })

  it("hands the living example over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]") as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("cancels on Escape and keeps string options working", () => {
    const onSave = vi.fn()
    render(<InlineSelect label="Status" options={["queued", "done"]} defaultValue="queued" onSave={onSave} />)
    fireEvent.click(screen.getByRole("button", { name: /queued/ }))
    const select = screen.getByLabelText("Status")
    fireEvent.change(select, { target: { value: "done" } })
    fireEvent.keyDown(select, { key: "Escape" })
    expect(onSave).not.toHaveBeenCalled()
    expect(screen.getByRole("button", { name: /queued/ })).toBeTruthy()
  })
})
