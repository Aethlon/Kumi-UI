import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ActionMenu } from "./action-menu"
import { actionMenuVariants } from "./action-menu.variants"
import Example from "./examples/action-menu"

const TRIGGER = "Open actions menu"

function pressOpen(trigger: HTMLElement) {
  trigger.focus()
  fireEvent.keyDown(trigger, { key: "ArrowDown" })
  return screen.findByRole("menu")
}

function highlighted(menu: HTMLElement) {
  return menu.querySelector<HTMLElement>("[data-highlighted]")
}

describe("ActionMenu", () => {
  it("opens row actions and reports the chosen item", () => {
    const onSelect = vi.fn()
    render(<ActionMenu onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Duplicate/ }))
    expect(onSelect).toHaveBeenCalledWith("duplicate", expect.objectContaining({ label: "Duplicate" }))
  })

  it("separates destructive actions and still reports them", () => {
    const onSelect = vi.fn()
    render(<ActionMenu onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Delete/ }))
    expect(onSelect).toHaveBeenCalledWith("delete", expect.objectContaining({ destructive: true }))
  })

  it("supports custom items and the panel variant", () => {
    render(<ActionMenu items={[{ id: "inspect", label: "Inspect" }]} variant="panel" />)
    expect(actionMenuVariants({ variant: "panel" })).toContain("border-border/35")
    fireEvent.click(screen.getByRole("button", { name: TRIGGER }))
    expect(screen.getByRole("menuitem", { name: /Inspect/ })).toBeTruthy()
    expect(screen.queryByRole("menuitem", { name: /Delete/ })).toBeNull()
  })

  it("exposes trigger aria state and moves the highlight with Arrow/Home/End", async () => {
    render(<ActionMenu />)
    const trigger = screen.getByRole("button", { name: TRIGGER })
    expect(trigger).toHaveAttribute("aria-haspopup", "menu")
    expect(trigger).toHaveAttribute("aria-expanded", "false")

    const menu = await pressOpen(trigger)
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    expect(highlighted(menu)).toHaveTextContent("Edit")
    expect(menu.querySelector("[data-active]")).toBeNull()

    fireEvent.keyDown(highlighted(menu)!, { key: "ArrowDown" })
    expect(highlighted(menu)).toHaveTextContent("Duplicate")
    fireEvent.keyDown(highlighted(menu)!, { key: "End" })
    expect(highlighted(menu)).toHaveTextContent("Delete")
    fireEvent.keyDown(highlighted(menu)!, { key: "Home" })
    expect(highlighted(menu)).toHaveTextContent("Edit")
  })

  it("selects the highlighted item with Enter", async () => {
    const onSelect = vi.fn()
    render(<ActionMenu onSelect={onSelect} />)
    const menu = await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.keyDown(highlighted(menu)!, { key: "ArrowDown" })
    fireEvent.keyDown(highlighted(menu)!, { key: "Enter" })
    expect(onSelect).toHaveBeenCalledWith("duplicate", expect.objectContaining({ label: "Duplicate" }))
    expect(screen.queryByRole("menu")).toBeNull()
  })

  it("selects the highlighted item with Space", async () => {
    const onSelect = vi.fn()
    render(<ActionMenu onSelect={onSelect} />)
    const menu = await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.keyDown(highlighted(menu)!, { key: " " })
    expect(onSelect).toHaveBeenCalledWith("edit", expect.objectContaining({ label: "Edit" }))
  })

  it("closes on Escape and returns focus to the trigger", async () => {
    render(<ActionMenu />)
    const trigger = screen.getByRole("button", { name: TRIGGER })
    const menu = await pressOpen(trigger)
    fireEvent.keyDown(highlighted(menu)!, { key: "Escape" })
    expect(screen.queryByRole("menu")).toBeNull()
    await waitFor(() => expect(document.activeElement).toBe(trigger))
    const reopened = await pressOpen(trigger)
    expect(highlighted(reopened)).toBeTruthy()
  })

  it("closes on outside press", async () => {
    render(<ActionMenu />)
    await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.pointerDown(document.body)
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull())
  })

  it("supports typeahead", async () => {
    render(<ActionMenu />)
    const menu = await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.keyDown(highlighted(menu)!, { key: "a" })
    expect(highlighted(menu)).toHaveTextContent("Archive")
  })

  it("drives menu motion from open/closed state and caps width", async () => {
    render(<ActionMenu />)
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
    fireEvent.click(screen.getByRole("menuitem", { name: /Archive/ }))
    expect(screen.getByText("LAST ACTION / ARCHIVE")).toBeTruthy()
  })
})
