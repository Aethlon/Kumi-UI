import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { InlineSelect } from "./inline-select"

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
