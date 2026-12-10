import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ActionMenu } from "./action-menu"
import { actionMenuVariants } from "./action-menu.variants"
import Example from "./examples/action-menu"

describe("ActionMenu", () => {
  it("opens row actions and reports the chosen item", () => {
    const onSelect = vi.fn()
    render(<ActionMenu onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: "Open actions menu" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Duplicate/ }))
    expect(onSelect).toHaveBeenCalledWith("duplicate", expect.objectContaining({ label: "Duplicate" }))
  })

  it("separates destructive actions and still reports them", () => {
    const onSelect = vi.fn()
    render(<ActionMenu onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: "Open actions menu" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Delete/ }))
    expect(onSelect).toHaveBeenCalledWith("delete", expect.objectContaining({ destructive: true }))
  })

  it("supports custom items and the panel variant", () => {
    render(<ActionMenu items={[{ id: "inspect", label: "Inspect" }]} variant="panel" />)
    expect(actionMenuVariants({ variant: "panel" })).toContain("border-border/35")
    fireEvent.click(screen.getByRole("button", { name: "Open actions menu" }))
    expect(screen.getByRole("menuitem", { name: /Inspect/ })).toBeTruthy()
    expect(screen.queryByRole("menuitem", { name: /Delete/ })).toBeNull()
  })

  it("example readout follows selection", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Open actions menu" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Archive/ }))
    expect(screen.getByText("LAST ACTION / ARCHIVE")).toBeTruthy()
  })
})
