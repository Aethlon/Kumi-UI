import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CommandSheet } from "./command-sheet"
import { commandSheetVariants } from "./command-sheet.variants"
import Example from "./examples/command-sheet"

function openPalette() {
  const trigger = screen.getByRole("button", { name: "Search commands" })
  trigger.focus()
  fireEvent.click(trigger)
  return trigger
}

function pressOutside() {
  const backdrop = document.querySelector('[data-slot="sheet-overlay"]') as Element
  fireEvent.pointerDown(backdrop)
  fireEvent.mouseDown(backdrop)
  fireEvent.click(backdrop)
}

describe("CommandSheet", () => {
  it("opens the palette in a sheet and reports the chosen command", () => {
    const onSelect = vi.fn()
    render(<CommandSheet onSelect={onSelect} />)
    openPalette()
    fireEvent.click(screen.getByRole("option", { name: /Toggle theme/ }))
    expect(onSelect).toHaveBeenCalledWith("toggle-theme", expect.objectContaining({ label: "Toggle theme" }))
  })

  it("filters commands by typed query", () => {
    render(<CommandSheet />)
    openPalette()
    fireEvent.change(screen.getByPlaceholderText("Type a command or search..."), { target: { value: "telemetry" } })
    expect(screen.getByRole("option", { name: /Open telemetry/ })).toBeTruthy()
    expect(screen.queryByRole("option", { name: /Toggle theme/ })).toBeNull()
  })

  it("closes on Escape and restores focus to the trigger", async () => {
    render(<CommandSheet />)
    const trigger = openPalette()
    await screen.findByRole("dialog")

    fireEvent.keyDown(screen.getByPlaceholderText("Type a command or search..."), { key: "Escape", code: "Escape" })
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
    await waitFor(() => expect(document.activeElement).toBe(trigger))
  })

  it("dismisses on outside press", async () => {
    render(<CommandSheet />)
    openPalette()
    await screen.findByRole("dialog")

    pressOutside()
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
  })

  it("supports custom commands and the quiet variant", () => {
    render(<CommandSheet variant="quiet" commands={[{ id: "deploy", label: "Deploy relay", group: "Actions" }]} />)
    expect(commandSheetVariants({ variant: "quiet" })).toContain("text-muted-foreground")
    openPalette()
    expect(screen.getByRole("option", { name: /Deploy relay/ })).toBeTruthy()
  })

  it("example readout follows selection", () => {
    render(<Example />)
    openPalette()
    fireEvent.click(screen.getByRole("option", { name: /New relay/ }))
    expect(screen.getByText(/LAST COMMAND \/ NEW-RELAY/)).toBeTruthy()
  })

  it("keeps 44px-class touch rows and safe motion under reduced motion", async () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    render(<CommandSheet />)
    openPalette()
    await screen.findByRole("dialog")

    const input = screen.getByPlaceholderText("Type a command or search...")
    expect(input.className).toContain("h-11")
    expect(document.querySelector(".animate-bounce")).toBeNull()
  })

  it("locks page scroll while the palette is open", async () => {
    render(<CommandSheet />)
    openPalette()
    await screen.findByRole("dialog")
    await waitFor(() =>
      expect(document.documentElement).toHaveAttribute("data-base-ui-scroll-locked")
    )
  })
})
