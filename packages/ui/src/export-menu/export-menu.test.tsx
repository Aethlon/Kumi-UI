import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ExportMenu } from "./export-menu"
import { exportMenuVariants } from "./export-menu.variants"
import Example from "./examples/export-menu"

const TRIGGER = "Open export menu"

function pressOpen(trigger: HTMLElement) {
  trigger.focus()
  fireEvent.keyDown(trigger, { key: "ArrowDown" })
  return screen.findByRole("menu")
}

function highlighted(menu: HTMLElement) {
  return menu.querySelector<HTMLElement>("[data-highlighted]")
}

describe("ExportMenu", () => {
  it("opens formats and reports selection", () => {
    const onSelect = vi.fn()
    render(<ExportMenu onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Export as CSV/ }))
    expect(onSelect).toHaveBeenCalledWith("csv", expect.objectContaining({ label: "Export as CSV" }))
  })

  it("disables the trigger when there are no formats", () => {
    render(<ExportMenu items={[]} />)
    expect((screen.getByRole("button", { name: TRIGGER }) as HTMLButtonElement).disabled).toBe(true)
  })

  it("supports the panel variant", () => {
    render(<ExportMenu variant="panel" />)
    expect(exportMenuVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("exposes trigger aria state and moves the highlight with Arrow/Home/End", async () => {
    render(<ExportMenu />)
    const trigger = screen.getByRole("button", { name: TRIGGER })
    expect(trigger).toHaveAttribute("aria-haspopup", "menu")
    expect(trigger).toHaveAttribute("aria-expanded", "false")

    const menu = await pressOpen(trigger)
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    expect(highlighted(menu)).toHaveTextContent("Export as CSV")
    expect(menu.querySelector("[data-active]")).toBeNull()

    fireEvent.keyDown(highlighted(menu)!, { key: "ArrowDown" })
    expect(highlighted(menu)).toHaveTextContent("Export as JSON")
    fireEvent.keyDown(highlighted(menu)!, { key: "End" })
    expect(highlighted(menu)).toHaveTextContent("Export as image")
    fireEvent.keyDown(highlighted(menu)!, { key: "Home" })
    expect(highlighted(menu)).toHaveTextContent("Export as CSV")
  })

  it("selects the highlighted format with Enter", async () => {
    const onSelect = vi.fn()
    render(<ExportMenu onSelect={onSelect} />)
    const menu = await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.keyDown(highlighted(menu)!, { key: "ArrowDown" })
    fireEvent.keyDown(highlighted(menu)!, { key: "Enter" })
    expect(onSelect).toHaveBeenCalledWith("json", expect.objectContaining({ label: "Export as JSON" }))
    expect(screen.queryByRole("menu")).toBeNull()
  })

  it("selects the highlighted format with Space", async () => {
    const onSelect = vi.fn()
    render(<ExportMenu onSelect={onSelect} />)
    const menu = await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.keyDown(highlighted(menu)!, { key: " " })
    expect(onSelect).toHaveBeenCalledWith("csv", expect.objectContaining({ label: "Export as CSV" }))
  })

  it("closes on Escape and returns focus to the trigger", async () => {
    render(<ExportMenu />)
    const trigger = screen.getByRole("button", { name: TRIGGER })
    const menu = await pressOpen(trigger)
    fireEvent.keyDown(highlighted(menu)!, { key: "Escape" })
    expect(screen.queryByRole("menu")).toBeNull()
    await waitFor(() => expect(document.activeElement).toBe(trigger))
    const reopened = await pressOpen(trigger)
    expect(highlighted(reopened)).toBeTruthy()
  })

  it("closes on outside press", async () => {
    render(<ExportMenu />)
    await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.pointerDown(document.body)
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull())
  })

  it("supports typeahead", async () => {
    render(<ExportMenu />)
    const menu = await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.keyDown(highlighted(menu)!, { key: "e" })
    expect(highlighted(menu)).toHaveTextContent("Export as JSON")
  })

  it("drives menu motion from open/closed state and caps width", async () => {
    render(<ExportMenu />)
    const menu = await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    expect(menu.className).toContain("data-open:s02-menu-in")
    expect(menu.className).toContain("data-closed:s02-menu-out")
    expect(menu.className).toContain("s02-list-in")
    expect(menu.className).toContain("origin-(--transform-origin)")
    expect(menu).toHaveAttribute("data-side")
    expect(menu.className).toContain("max-w-[calc(100vw-1.5rem)]")
    expect(menu.className).toContain("overscroll-contain")
    expect(menu.className).toContain("min-h-11")
    expect(menu.className).toContain("active:bg-accent")
    expect(menu.className).toContain("max-h-(--available-height)")
  })

  it("example readout follows selection", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Export as PDF/ }))
    expect(screen.getByText("FORMAT / PDF")).toBeTruthy()
  })
})
