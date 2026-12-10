import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { MenuPanel } from "./menu-panel"
import { menuPanelVariants } from "./menu-panel.variants"
import Example from "./examples/menu-panel"

describe("MenuPanel", () => {
  it("opens grouped items and reports selection across groups", () => {
    const onSelect = vi.fn()
    render(<MenuPanel triggerLabel="Relay actions" onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /Relay actions/ }))
    expect(screen.getByText("File")).toBeTruthy()
    fireEvent.click(screen.getByRole("menuitem", { name: /Open console/ }))
    expect(onSelect).toHaveBeenCalledWith("open", expect.objectContaining({ label: "Open console" }))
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
})
