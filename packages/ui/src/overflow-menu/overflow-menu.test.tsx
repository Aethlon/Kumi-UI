import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { OverflowMenu } from "./overflow-menu"
import { overflowMenuVariants } from "./overflow-menu.variants"
import Example from "./examples/overflow-menu"

describe("OverflowMenu", () => {
  it("opens from the ellipsis button and reports selection", () => {
    const onSelect = vi.fn()
    render(<OverflowMenu onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: "More actions" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Duplicate/ }))
    expect(onSelect).toHaveBeenCalledWith("duplicate", expect.objectContaining({ label: "Duplicate" }))
  })

  it("separates destructive items and disables unavailable ones", () => {
    render(<OverflowMenu items={[{ id: "a", label: "Archive" }, { id: "b", label: "Locked", disabled: true }, { id: "d", label: "Delete", destructive: true }]} />)
    fireEvent.click(screen.getByRole("button", { name: "More actions" }))
    expect(screen.getByRole("menuitem", { name: /Delete/ }).getAttribute("data-variant")).toBe("destructive")
    expect(screen.getByRole("menuitem", { name: /Locked/ }).getAttribute("data-disabled")).not.toBeNull()
    expect(overflowMenuVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("example readout follows selection", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "More actions" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Share/ }))
    expect(screen.getByText("LAST ACTION / SHARE")).toBeTruthy()
  })
})
