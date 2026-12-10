import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { OverflowMenu } from "./overflow-menu"
import { overflowMenuVariants } from "./overflow-menu.variants"
import Example from "./examples/overflow-menu"

const TRIGGER = "More actions"

function pressOpen(trigger: HTMLElement) {
  trigger.focus()
  fireEvent.keyDown(trigger, { key: "ArrowDown" })
  return screen.findByRole("menu")
}

function highlighted(menu: HTMLElement) {
  return menu.querySelector<HTMLElement>("[data-highlighted]")
}

describe("OverflowMenu", () => {
  it("opens from the ellipsis button and reports selection", () => {
    const onSelect = vi.fn()
    render(<OverflowMenu onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Duplicate/ }))
    expect(onSelect).toHaveBeenCalledWith("duplicate", expect.objectContaining({ label: "Duplicate" }))
  })

  it("separates destructive items and disables unavailable ones", () => {
    render(<OverflowMenu items={[{ id: "a", label: "Archive" }, { id: "b", label: "Locked", disabled: true }, { id: "d", label: "Delete", destructive: true }]} />)
    fireEvent.click(screen.getByRole("button", { name: TRIGGER }))
    expect(screen.getByRole("menuitem", { name: /Delete/ }).getAttribute("data-variant")).toBe("destructive")
    expect(screen.getByRole("menuitem", { name: /Locked/ }).getAttribute("data-disabled")).not.toBeNull()
    expect(overflowMenuVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("exposes trigger aria state and moves the highlight with Arrow/Home/End", async () => {
    render(<OverflowMenu />)
    const trigger = screen.getByRole("button", { name: TRIGGER })
    expect(trigger).toHaveAttribute("aria-haspopup", "menu")
    expect(trigger).toHaveAttribute("aria-expanded", "false")

    const menu = await pressOpen(trigger)
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    expect(highlighted(menu)).toHaveTextContent("Rename")
    expect(menu.querySelector("[data-active]")).toBeNull()

    fireEvent.keyDown(highlighted(menu)!, { key: "ArrowDown" })
    expect(highlighted(menu)).toHaveTextContent("Duplicate")
    fireEvent.keyDown(highlighted(menu)!, { key: "End" })
    expect(highlighted(menu)).toHaveTextContent("Delete")
    fireEvent.keyDown(highlighted(menu)!, { key: "Home" })
    expect(highlighted(menu)).toHaveTextContent("Rename")
  })

  it("selects the highlighted item with Enter", async () => {
    const onSelect = vi.fn()
    render(<OverflowMenu onSelect={onSelect} />)
    const menu = await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.keyDown(highlighted(menu)!, { key: "ArrowDown" })
    fireEvent.keyDown(highlighted(menu)!, { key: "Enter" })
    expect(onSelect).toHaveBeenCalledWith("duplicate", expect.objectContaining({ label: "Duplicate" }))
    expect(screen.queryByRole("menu")).toBeNull()
  })

  it("selects the highlighted item with Space", async () => {
    const onSelect = vi.fn()
    render(<OverflowMenu onSelect={onSelect} />)
    const menu = await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.keyDown(highlighted(menu)!, { key: " " })
    expect(onSelect).toHaveBeenCalledWith("rename", expect.objectContaining({ label: "Rename" }))
  })

  it("closes on Escape and returns focus to the trigger", async () => {
    render(<OverflowMenu />)
    const trigger = screen.getByRole("button", { name: TRIGGER })
    const menu = await pressOpen(trigger)
    fireEvent.keyDown(highlighted(menu)!, { key: "Escape" })
    expect(screen.queryByRole("menu")).toBeNull()
    await waitFor(() => expect(document.activeElement).toBe(trigger))
    const reopened = await pressOpen(trigger)
    expect(highlighted(reopened)).toBeTruthy()
  })

  it("closes on outside press", async () => {
    render(<OverflowMenu />)
    await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.pointerDown(document.body)
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull())
  })

  it("supports typeahead", async () => {
    render(<OverflowMenu />)
    const menu = await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.keyDown(highlighted(menu)!, { key: "s" })
    expect(highlighted(menu)).toHaveTextContent("Share")
  })

  it("drives menu motion from open/closed state and caps width", async () => {
    render(<OverflowMenu />)
    const menu = await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    expect(menu.className).toContain("data-open:s02-menu-in")
    expect(menu.className).toContain("data-closed:s02-menu-out")
    expect(menu.className).toContain("s02-list-in")
    expect(menu.className).toContain("origin-(--transform-origin)")
    expect(menu).toHaveAttribute("data-side")
    expect(menu.className).not.toContain("s02-pop-in")
    expect(menu.className).not.toContain("s02-pop-out")
    expect(menu.className).toContain("max-w-[calc(100vw-1.5rem)]")
    expect(menu.className).toContain("overscroll-contain")
    expect(menu.className).toContain("min-h-11")
    expect(menu.className).toContain("active:bg-accent")
    expect(menu.className).toContain("max-h-(--available-height)")
  })

  it("example readout follows selection", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Share/ }))
    expect(screen.getByText("LAST ACTION / SHARE")).toBeTruthy()
  })
})
