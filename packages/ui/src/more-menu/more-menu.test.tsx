import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { MoreMenu } from "./more-menu"
import { moreMenuVariants } from "./more-menu.variants"
import Example from "./examples/more-menu"

describe("MoreMenu", () => {
  it("opens overflow actions and reports selection", () => {
    const onSelect = vi.fn()
    render(<MoreMenu onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: "Open more menu" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Rename/ }))
    expect(onSelect).toHaveBeenCalledWith("rename", expect.objectContaining({ label: "Rename" }))
  })

  it("separates the destructive remove action", () => {
    const onSelect = vi.fn()
    render(<MoreMenu onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: "Open more menu" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Remove/ }))
    expect(onSelect).toHaveBeenCalledWith("remove", expect.objectContaining({ destructive: true }))
  })

  it("supports the panel variant", () => {
    render(<MoreMenu variant="panel" />)
    expect(moreMenuVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("example readout follows selection", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Open more menu" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Download/ }))
    expect(screen.getByText("LAST ACTION / DOWNLOAD")).toBeTruthy()
  })
})
