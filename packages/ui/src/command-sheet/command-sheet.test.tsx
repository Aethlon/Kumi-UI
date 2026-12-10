import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CommandSheet } from "./command-sheet"
import { commandSheetVariants } from "./command-sheet.variants"
import Example from "./examples/command-sheet"

describe("CommandSheet", () => {
  it("opens the palette in a sheet and reports the chosen command", () => {
    const onSelect = vi.fn()
    render(<CommandSheet onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: "Search commands" }))
    fireEvent.click(screen.getByRole("option", { name: /Toggle theme/ }))
    expect(onSelect).toHaveBeenCalledWith("toggle-theme", expect.objectContaining({ label: "Toggle theme" }))
  })

  it("filters commands by typed query", () => {
    render(<CommandSheet />)
    fireEvent.click(screen.getByRole("button", { name: "Search commands" }))
    fireEvent.change(screen.getByPlaceholderText("Type a command or search..."), { target: { value: "telemetry" } })
    expect(screen.getByRole("option", { name: /Open telemetry/ })).toBeTruthy()
    expect(screen.queryByRole("option", { name: /Toggle theme/ })).toBeNull()
  })

  it("supports custom commands and the quiet variant", () => {
    render(<CommandSheet variant="quiet" commands={[{ id: "deploy", label: "Deploy relay", group: "Actions" }]} />)
    expect(commandSheetVariants({ variant: "quiet" })).toContain("text-muted-foreground")
    fireEvent.click(screen.getByRole("button", { name: "Search commands" }))
    expect(screen.getByRole("option", { name: /Deploy relay/ })).toBeTruthy()
  })

  it("example readout follows selection", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Search commands" }))
    fireEvent.click(screen.getByRole("option", { name: /New relay/ }))
    expect(screen.getByText("LAST COMMAND / NEW-RELAY")).toBeTruthy()
  })
})
