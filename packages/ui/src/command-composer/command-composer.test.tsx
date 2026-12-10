import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CommandComposer } from "./command-composer"

describe("CommandComposer", () => {
  it("renders search, command list, and labelled draft", () => {
    render(<CommandComposer label="Rewrite" />)
    expect(screen.getByText("Rewrite")).toBeTruthy()
    expect(screen.getByLabelText("Search commands")).toBeTruthy()
    expect(screen.getByLabelText("Draft")).toBeTruthy()
    expect(screen.getByRole("option", { name: /summarize/i })).toBeTruthy()
  })

  it("appends the picked command and tracks it as recent", () => {
    const onValueChange = vi.fn()
    render(<CommandComposer defaultValue="Long paragraph" onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText("Search commands"), { target: { value: "summ" } })
    fireEvent.click(screen.getByRole("option", { name: /summarize/i }))
    expect(onValueChange).toHaveBeenCalledWith("Long paragraph /summarize ")
    expect(screen.getAllByText("/summarize").length).toBeGreaterThan(1)
  })

  it("picks the active command with Enter after arrowing", () => {
    const onCommandSelect = vi.fn()
    render(<CommandComposer onCommandSelect={onCommandSelect} />)
    const search = screen.getByLabelText("Search commands")
    fireEvent.keyDown(search, { key: "ArrowDown" })
    fireEvent.keyDown(search, { key: "Enter" })
    expect(onCommandSelect).toHaveBeenCalledWith(expect.objectContaining({ label: "bulletize" }))
  })
})
