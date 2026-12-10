import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SortMenu } from "./sort-menu"
import { sortMenuVariants } from "./sort-menu.variants"
import Example from "./examples/sort-menu"

const TRIGGER = /Sort by/

function pressOpen(trigger: HTMLElement) {
  trigger.focus()
  fireEvent.keyDown(trigger, { key: "ArrowDown" })
  return screen.findByRole("menu")
}

function highlighted(menu: HTMLElement) {
  return menu.querySelector<HTMLElement>("[data-highlighted]")
}

describe("SortMenu", () => {
  it("reports the chosen field and updates the trigger (uncontrolled)", () => {
    const onValueChange = vi.fn()
    render(<SortMenu onValueChange={onValueChange} />)
    const trigger = screen.getByRole("button", { name: /Sort by Name/ })
    fireEvent.click(trigger)
    fireEvent.click(screen.getByRole("menuitemradio", { name: /Size/ }))
    expect(onValueChange).toHaveBeenCalledWith("size", expect.objectContaining({ label: "Size" }))
    expect(trigger.textContent).toContain("Size")
  })

  it("reports direction changes", () => {
    const onDirectionChange = vi.fn()
    render(<SortMenu onDirectionChange={onDirectionChange} />)
    fireEvent.click(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.click(screen.getByRole("menuitemradio", { name: /Descending/ }))
    expect(onDirectionChange).toHaveBeenCalledWith("desc")
  })

  it("honors a controlled value and quiet variant", () => {
    render(<SortMenu value="priority" variant="quiet" />)
    expect(sortMenuVariants({ variant: "quiet" })).toContain("text-muted-foreground")
    expect(screen.getByRole("button", { name: /Sort by Priority/ }).textContent).toContain("Priority")
  })

  it("exposes trigger aria state and moves the highlight with Arrow/Home/End", async () => {
    render(<SortMenu />)
    const trigger = screen.getByRole("button", { name: TRIGGER })
    expect(trigger).toHaveAttribute("aria-haspopup", "menu")
    expect(trigger).toHaveAttribute("aria-expanded", "false")

    const menu = await pressOpen(trigger)
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    expect(highlighted(menu)).toHaveTextContent("Name")
    expect(menu.querySelector("[data-active]")).toBeNull()

    fireEvent.keyDown(highlighted(menu)!, { key: "ArrowDown" })
    expect(highlighted(menu)).toHaveTextContent("Last updated")
    fireEvent.keyDown(highlighted(menu)!, { key: "End" })
    expect(highlighted(menu)).toHaveTextContent("Descending")
    fireEvent.keyDown(highlighted(menu)!, { key: "Home" })
    expect(highlighted(menu)).toHaveTextContent("Name")
  })

  it("selects the highlighted field with Enter", async () => {
    const onValueChange = vi.fn()
    render(<SortMenu onValueChange={onValueChange} />)
    const menu = await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.keyDown(highlighted(menu)!, { key: "ArrowDown" })
    fireEvent.keyDown(highlighted(menu)!, { key: "Enter" })
    expect(onValueChange).toHaveBeenCalledWith("updated", expect.objectContaining({ label: "Last updated" }))
    expect(screen.getByRole("menuitemradio", { name: /Last updated/ })).toHaveAttribute("aria-checked", "true")
  })

  it("selects the highlighted field with Space", async () => {
    const onValueChange = vi.fn()
    render(<SortMenu onValueChange={onValueChange} />)
    const menu = await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.keyDown(highlighted(menu)!, { key: " " })
    expect(onValueChange).toHaveBeenCalledWith("name", expect.objectContaining({ label: "Name" }))
  })

  it("closes on Escape and returns focus to the trigger", async () => {
    render(<SortMenu />)
    const trigger = screen.getByRole("button", { name: TRIGGER })
    const menu = await pressOpen(trigger)
    fireEvent.keyDown(highlighted(menu)!, { key: "Escape" })
    expect(screen.queryByRole("menu")).toBeNull()
    await waitFor(() => expect(document.activeElement).toBe(trigger))
    const reopened = await pressOpen(trigger)
    expect(highlighted(reopened)).toBeTruthy()
  })

  it("closes on outside press", async () => {
    render(<SortMenu />)
    await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.pointerDown(document.body)
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull())
  })

  it("supports typeahead", async () => {
    render(<SortMenu />)
    const menu = await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.keyDown(highlighted(menu)!, { key: "p" })
    expect(highlighted(menu)).toHaveTextContent("Priority")
  })

  it("drives menu motion from open/closed state and caps width", async () => {
    render(<SortMenu />)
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

  it("example readout follows both choices", () => {
    render(<Example />)
    expect(screen.getByText("SORT / UPDATED DESC")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Sort by Last updated/ }))
    fireEvent.click(screen.getByRole("menuitemradio", { name: /Ascending/ }))
    expect(screen.getByText("SORT / UPDATED ASC")).toBeTruthy()
  })
})
