import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { MenuPanel } from "./menu-panel"
import { menuPanelVariants } from "./menu-panel.variants"
import Example from "./examples/menu-panel"

function pressOutside() {
  fireEvent.pointerDown(document.body)
  fireEvent.pointerUp(document.body)
  fireEvent.click(document.body)
}

describe("MenuPanel", () => {
  it("opens grouped items and reports selection across groups", () => {
    const onSelect = vi.fn()
    render(<MenuPanel triggerLabel="Relay actions" onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /Relay actions/ }))
    expect(screen.getByText("File")).toBeTruthy()
    fireEvent.click(screen.getByRole("menuitem", { name: /Open console/ }))
    expect(onSelect).toHaveBeenCalledWith("open", expect.objectContaining({ label: "Open console" }))
  })

  it("traverses items with the keyboard and restores focus on Escape", async () => {
    render(<MenuPanel triggerLabel="Relay actions" />)
    const trigger = screen.getByRole("button", { name: /Relay actions/ })
    trigger.focus()

    fireEvent.keyDown(trigger, { key: "ArrowDown" })
    await screen.findByRole("menu")
    await waitFor(() => expect(document.activeElement?.getAttribute("role")).toBe("menuitem"))
    const first = document.activeElement
    expect(first?.textContent).toContain("New relay")
    expect(first).toHaveAttribute("data-highlighted")

    fireEvent.keyDown(document.activeElement as Element, { key: "ArrowDown" })
    expect(document.activeElement?.textContent).toContain("Open console")

    fireEvent.keyDown(document.activeElement as Element, { key: "Escape" })
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull())
    await waitFor(() => expect(document.activeElement).toBe(trigger))
  })

  it("dismisses on outside press", async () => {
    render(<MenuPanel triggerLabel="Relay actions" />)
    fireEvent.click(screen.getByRole("button", { name: /Relay actions/ }))
    await screen.findByRole("menu")

    pressOutside()
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull())
  })

  it("marks destructive items and disables unavailable ones", () => {
    render(<MenuPanel triggerLabel="Relay actions" />)
    fireEvent.click(screen.getByRole("button", { name: /Relay actions/ }))
    const del = screen.getByRole("menuitem", { name: /Delete relay/ })
    expect(del.getAttribute("data-variant")).toBe("destructive")
    const redo = screen.getByRole("menuitem", { name: /Redo/ })
    expect(redo.getAttribute("data-disabled")).not.toBeNull()
    expect(menuPanelVariants({ variant: "quiet" })).toContain("text-muted-foreground")
  })

  it("example readout follows selection", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Relay actions/ }))
    fireEvent.click(screen.getByRole("menuitem", { name: /New relay/ }))
    expect(screen.getByText("LAST ACTION / NEW")).toBeTruthy()
  })

  it("uses one shipped menu keyframe pair, safe under reduced motion", async () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    render(<MenuPanel triggerLabel="Relay actions" />)
    fireEvent.click(screen.getByRole("button", { name: /Relay actions/ }))

    const menu = await screen.findByRole("menu")
    expect(menu.className).toMatch(/data-open:s02-\w+-in/)
    expect(menu.className).toMatch(/data-closed:s02-\w+-out/)
    expect(document.querySelector(".animate-bounce")).toBeNull()
  })
})
