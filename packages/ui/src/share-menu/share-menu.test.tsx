import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ShareMenu } from "./share-menu"
import { shareMenuVariants } from "./share-menu.variants"
import Example from "./examples/share-menu"

const TRIGGER = "Open share menu"

function pressOpen(trigger: HTMLElement) {
  trigger.focus()
  fireEvent.keyDown(trigger, { key: "ArrowDown" })
  return screen.findByRole("menu")
}

function highlighted(menu: HTMLElement) {
  return menu.querySelector<HTMLElement>("[data-highlighted]")
}

describe("ShareMenu", () => {
  it("opens destinations and reports selection", () => {
    const onSelect = vi.fn()
    render(<ShareMenu shareUrl="https://example.test/r" onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Share via email/ }))
    expect(onSelect).toHaveBeenCalledWith("email", expect.objectContaining({ label: "Share via email" }))
  })

  it("shows copied feedback after copy-link", () => {
    render(<ShareMenu shareUrl="https://example.test/r" />)
    fireEvent.click(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Copy link/ }))
    expect(screen.getByRole("button", { name: TRIGGER }).textContent).toContain("Copied")
  })

  it("supports the panel variant", () => {
    render(<ShareMenu variant="panel" />)
    expect(shareMenuVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("exposes trigger aria state and moves the highlight with Arrow/Home/End", async () => {
    render(<ShareMenu />)
    const trigger = screen.getByRole("button", { name: TRIGGER })
    expect(trigger).toHaveAttribute("aria-haspopup", "menu")
    expect(trigger).toHaveAttribute("aria-expanded", "false")

    const menu = await pressOpen(trigger)
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    expect(highlighted(menu)).toHaveTextContent("Copy link")
    expect(menu.querySelector("[data-active]")).toBeNull()

    fireEvent.keyDown(highlighted(menu)!, { key: "ArrowDown" })
    expect(highlighted(menu)).toHaveTextContent("Share via email")
    fireEvent.keyDown(highlighted(menu)!, { key: "End" })
    expect(highlighted(menu)).toHaveTextContent("Copy embed code")
    fireEvent.keyDown(highlighted(menu)!, { key: "Home" })
    expect(highlighted(menu)).toHaveTextContent("Copy link")
  })

  it("selects the highlighted destination with Enter", async () => {
    const onSelect = vi.fn()
    render(<ShareMenu shareUrl="https://example.test/r" onSelect={onSelect} />)
    const menu = await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.keyDown(highlighted(menu)!, { key: "ArrowDown" })
    fireEvent.keyDown(highlighted(menu)!, { key: "Enter" })
    expect(onSelect).toHaveBeenCalledWith("email", expect.objectContaining({ label: "Share via email" }))
    expect(screen.queryByRole("menu")).toBeNull()
  })

  it("selects the highlighted destination with Space", async () => {
    const onSelect = vi.fn()
    render(<ShareMenu shareUrl="https://example.test/r" onSelect={onSelect} />)
    const menu = await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.keyDown(highlighted(menu)!, { key: " " })
    expect(onSelect).toHaveBeenCalledWith("copy-link", expect.objectContaining({ label: "Copy link" }))
  })

  it("closes on Escape and returns focus to the trigger", async () => {
    render(<ShareMenu />)
    const trigger = screen.getByRole("button", { name: TRIGGER })
    const menu = await pressOpen(trigger)
    fireEvent.keyDown(highlighted(menu)!, { key: "Escape" })
    expect(screen.queryByRole("menu")).toBeNull()
    await waitFor(() => expect(document.activeElement).toBe(trigger))
    const reopened = await pressOpen(trigger)
    expect(highlighted(reopened)).toBeTruthy()
  })

  it("closes on outside press", async () => {
    render(<ShareMenu />)
    await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.pointerDown(document.body)
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull())
  })

  it("supports typeahead", async () => {
    render(<ShareMenu />)
    const menu = await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.keyDown(highlighted(menu)!, { key: "c" })
    expect(highlighted(menu)).toHaveTextContent("Copy embed code")
  })

  it("drives menu motion from open/closed state and caps width", async () => {
    render(<ShareMenu />)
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
    fireEvent.click(screen.getByRole("menuitem", { name: /Copy embed code/ }))
    expect(screen.getByText("CHANNEL / EMBED")).toBeTruthy()
  })
})
