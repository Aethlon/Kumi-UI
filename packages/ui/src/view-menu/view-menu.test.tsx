import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ViewMenu } from "./view-menu"
import { viewMenuVariants } from "./view-menu.variants"
import Example from "./examples/view-menu"

const TRIGGER = /View as/

function pressOpen(trigger: HTMLElement) {
  trigger.focus()
  fireEvent.keyDown(trigger, { key: "ArrowDown" })
  return screen.findByRole("menu")
}

function highlighted(menu: HTMLElement) {
  return menu.querySelector<HTMLElement>("[data-highlighted]")
}

describe("ViewMenu", () => {
  it("reports the chosen layout and updates the trigger (uncontrolled)", () => {
    const onValueChange = vi.fn()
    render(<ViewMenu onValueChange={onValueChange} />)
    const trigger = screen.getByRole("button", { name: "View as List" })
    fireEvent.click(trigger)
    fireEvent.click(screen.getByRole("menuitemradio", { name: /Board/ }))
    expect(onValueChange).toHaveBeenCalledWith("board", expect.objectContaining({ label: "Board" }))
    expect(trigger.textContent).toContain("Board")
  })

  it("honors a controlled value", () => {
    render(<ViewMenu value="table" variant="quiet" />)
    expect(viewMenuVariants({ variant: "quiet" })).toContain("text-muted-foreground")
    expect(screen.getByRole("button", { name: "View as Table" }).textContent).toContain("Table")
  })

  it("exposes trigger aria state and moves the highlight with Arrow/Home/End", async () => {
    render(<ViewMenu />)
    const trigger = screen.getByRole("button", { name: TRIGGER })
    expect(trigger).toHaveAttribute("aria-haspopup", "menu")
    expect(trigger).toHaveAttribute("aria-expanded", "false")

    const menu = await pressOpen(trigger)
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    expect(highlighted(menu)).toHaveTextContent("List")
    expect(menu.querySelector("[data-active]")).toBeNull()

    fireEvent.keyDown(highlighted(menu)!, { key: "ArrowDown" })
    expect(highlighted(menu)).toHaveTextContent("Cards")
    fireEvent.keyDown(highlighted(menu)!, { key: "End" })
    expect(highlighted(menu)).toHaveTextContent("Table")
    fireEvent.keyDown(highlighted(menu)!, { key: "Home" })
    expect(highlighted(menu)).toHaveTextContent("List")
  })

  it("selects the highlighted layout with Enter", async () => {
    const onValueChange = vi.fn()
    render(<ViewMenu onValueChange={onValueChange} />)
    const menu = await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.keyDown(highlighted(menu)!, { key: "ArrowDown" })
    fireEvent.keyDown(highlighted(menu)!, { key: "Enter" })
    expect(onValueChange).toHaveBeenCalledWith("cards", expect.objectContaining({ label: "Cards" }))
    expect(screen.getByRole("menuitemradio", { name: /Cards/ })).toHaveAttribute("aria-checked", "true")
  })

  it("selects the highlighted layout with Space", async () => {
    const onValueChange = vi.fn()
    render(<ViewMenu onValueChange={onValueChange} />)
    const menu = await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.keyDown(highlighted(menu)!, { key: " " })
    expect(onValueChange).toHaveBeenCalledWith("list", expect.objectContaining({ label: "List" }))
  })

  it("closes on Escape and returns focus to the trigger", async () => {
    render(<ViewMenu />)
    const trigger = screen.getByRole("button", { name: TRIGGER })
    const menu = await pressOpen(trigger)
    fireEvent.keyDown(highlighted(menu)!, { key: "Escape" })
    expect(screen.queryByRole("menu")).toBeNull()
    await waitFor(() => expect(document.activeElement).toBe(trigger))
    const reopened = await pressOpen(trigger)
    expect(highlighted(reopened)).toBeTruthy()
  })

  it("closes on outside press", async () => {
    render(<ViewMenu />)
    await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.pointerDown(document.body)
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull())
  })

  it("supports typeahead", async () => {
    render(<ViewMenu />)
    const menu = await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.keyDown(highlighted(menu)!, { key: "t" })
    expect(highlighted(menu)).toHaveTextContent("Table")
  })

  it("drives menu motion from open/closed state and caps width", async () => {
    render(<ViewMenu />)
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
    expect(screen.getByText("VIEW / LIST")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "View as List" }))
    fireEvent.click(screen.getByRole("menuitemradio", { name: /Cards/ }))
    expect(screen.getByText("VIEW / CARDS")).toBeTruthy()
  })
})
