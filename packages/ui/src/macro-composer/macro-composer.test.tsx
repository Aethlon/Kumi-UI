import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { MacroComposer } from "./macro-composer"

describe("MacroComposer", () => {
  it("renders macros and a labelled draft", () => {
    render(<MacroComposer label="Quick inserts" />)
    expect(screen.getByText("Quick inserts")).toBeTruthy()
    expect(screen.getByLabelText("Draft")).toBeTruthy()
    expect(screen.getByRole("button", { name: /run macro standup update/i })).toBeTruthy()
  })

  it("appends macro steps and increments the run count", () => {
    const onValueChange = vi.fn()
    const onMacroRun = vi.fn()
    render(<MacroComposer onValueChange={onValueChange} onMacroRun={onMacroRun} />)
    fireEvent.click(screen.getByRole("button", { name: /run macro standup update/i }))
    expect(onValueChange).toHaveBeenCalledWith(expect.stringContaining("Yesterday:"))
    expect(onMacroRun).toHaveBeenCalledWith(expect.objectContaining({ id: "standup" }))
    expect(screen.getByText("ran 1×")).toBeTruthy()
  })

  it("adds a macro from the inline form and runs it", () => {
    const onValueChange = vi.fn()
    render(<MacroComposer onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText("New macro name"), { target: { value: "Weekly" } })
    fireEvent.change(screen.getByLabelText(/Steps/), { target: { value: "Headline, Risks" } })
    fireEvent.click(screen.getByRole("button", { name: /add macro/i }))
    fireEvent.click(screen.getByRole("button", { name: /run macro weekly/i }))
    expect(onValueChange).toHaveBeenCalledWith(expect.stringContaining("Headline"))
  })

  it("rejects an empty macro form", () => {
    render(<MacroComposer />)
    fireEvent.click(screen.getByRole("button", { name: /add macro/i }))
    expect(screen.getByRole("alert")).toBeTruthy()
  })
})
