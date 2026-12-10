import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { MoreMenu } from "./more-menu"
import { moreMenuVariants } from "./more-menu.variants"
import Example from "./examples/more-menu"

const TRIGGER = "Open more menu"

function pressOpen(trigger: HTMLElement) {
  trigger.focus()
  fireEvent.keyDown(trigger, { key: "ArrowDown" })
  return screen.findByRole("menu")
}

function highlighted(menu: HTMLElement) {
  return menu.querySelector<HTMLElement>("[data-highlighted]")
}

describe("MoreMenu", () => {
  it("opens overflow actions and reports selection", () => {
    const onSelect = vi.fn()
    render(<MoreMenu onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Rename/ }))
    expect(onSelect).toHaveBeenCalledWith("rename", expect.objectContaining({ label: "Rename" }))
  })

  it("separates the destructive remove action", () => {
    const onSelect = vi.fn()
    render(<MoreMenu onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Remove/ }))
    expect(onSelect).toHaveBeenCalledWith("remove", expect.objectContaining({ destructive: true }))
  })

  it("supports the panel variant", () => {
    render(<MoreMenu variant="panel" />)
    expect(moreMenuVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("exposes trigger aria state and moves the highlight with Arrow/Home/End", async () => {
    render(<MoreMenu />)
    const trigger = screen.getByRole("button", { name: TRIGGER })
    expect(trigger).toHaveAttribute("aria-haspopup", "menu")
    expect(trigger).toHaveAttribute("aria-expanded", "false")

    const menu = await pressOpen(trigger)
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    expect(highlighted(menu)).toHaveTextContent("Rename")
    expect(menu.querySelector("[data-active]")).toBeNull()

    fireEvent.keyDown(highlighted(menu)!, { key: "ArrowDown" })
    expect(highlighted(menu)).toHaveTextContent("Share")
    fireEvent.keyDown(highlighted(menu)!, { key: "End" })
    expect(highlighted(menu)).toHaveTextContent("Remove")
    fireEvent.keyDown(highlighted(menu)!, { key: "Home" })
    expect(highlighted(menu)).toHaveTextContent("Rename")
  })

  it("selects the highlighted item with Enter", async () => {
    const onSelect = vi.fn()
    render(<MoreMenu onSelect={onSelect} />)
    const menu = await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.keyDown(highlighted(menu)!, { key: "ArrowDown" })
    fireEvent.keyDown(highlighted(menu)!, { key: "Enter" })
    expect(onSelect).toHaveBeenCalledWith("share", expect.objectContaining({ label: "Share" }))
    expect(screen.queryByRole("menu")).toBeNull()
  })

  it("selects the highlighted item with Space", async () => {
    const onSelect = vi.fn()
    render(<MoreMenu onSelect={onSelect} />)
    const menu = await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.keyDown(highlighted(menu)!, { key: " " })
    expect(onSelect).toHaveBeenCalledWith("rename", expect.objectContaining({ label: "Rename" }))
  })

  it("closes on Escape and returns focus to the trigger", async () => {
    render(<MoreMenu />)
    const trigger = screen.getByRole("button", { name: TRIGGER })
    const menu = await pressOpen(trigger)
    fireEvent.keyDown(highlighted(menu)!, { key: "Escape" })
    expect(screen.queryByRole("menu")).toBeNull()
    await waitFor(() => expect(document.activeElement).toBe(trigger))
    const reopened = await pressOpen(trigger)
    expect(highlighted(reopened)).toBeTruthy()
  })

  it("closes on outside press", async () => {
    render(<MoreMenu />)
    await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.pointerDown(document.body)
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull())
  })

  it("supports typeahead", async () => {
    render(<MoreMenu />)
    const menu = await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.keyDown(highlighted(menu)!, { key: "a" })
    expect(highlighted(menu)).toHaveTextContent("Archive")
  })

  it("drives menu motion from open/closed state and caps width", async () => {
    render(<MoreMenu />)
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
    fireEvent.click(screen.getByRole("menuitem", { name: /Download/ }))
    expect(screen.getByText("LAST ACTION / DOWNLOAD")).toBeTruthy()
  })
})
