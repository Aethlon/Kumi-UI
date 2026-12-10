import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { MenuTrigger } from "./menu-trigger"
import { menuTriggerVariants } from "./menu-trigger.variants"
import Example from "./examples/menu-trigger"

const ITEMS = [
  { id: "duplicate", label: "Duplicate", shortcut: "Ctrl D" },
  { id: "delete", label: "Delete", destructive: true },
]

describe("MenuTrigger", () => {
  it("renders a labelled menu button", () => {
    render(<MenuTrigger label="Actions" items={ITEMS} />)
    expect(screen.getByRole("button", { name: "Actions" })).toBeTruthy()
  })

  it("opens the menu and reports the selected item", () => {
    const onSelect = vi.fn()
    render(<MenuTrigger label="Actions" items={ITEMS} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: "Actions" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Duplicate/ }))
    expect(onSelect).toHaveBeenCalledWith("duplicate", expect.objectContaining({ label: "Duplicate" }))
  })

  it("supports ghost variant classes and disabled state", () => {
    render(<MenuTrigger label="Actions" items={ITEMS} variant="ghost" disabled />)
    expect(screen.getByRole("button", { name: "Actions" }).hasAttribute("disabled")).toBe(true)
    expect(menuTriggerVariants({ variant: "ghost" })).toContain("text-muted-foreground")
  })

  it("example readout follows selection", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Document actions" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Rename/ }))
    expect(screen.getByText("LAST ACTION / RENAME")).toBeTruthy()
  })
})
