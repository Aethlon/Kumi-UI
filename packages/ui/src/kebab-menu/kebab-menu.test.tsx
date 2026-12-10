import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { KebabMenu } from "./kebab-menu"
import { kebabMenuVariants } from "./kebab-menu.variants"
import Example from "./examples/kebab-menu"

describe("KebabMenu", () => {
  it("opens from the icon trigger and reports selection", () => {
    const onSelect = vi.fn()
    render(<KebabMenu onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: "Open item menu" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Share/ }))
    expect(onSelect).toHaveBeenCalledWith("share", expect.objectContaining({ label: "Share" }))
  })

  it("separates the destructive item", () => {
    const onSelect = vi.fn()
    render(<KebabMenu onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: "Open item menu" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Delete/ }))
    expect(onSelect).toHaveBeenCalledWith("delete", expect.objectContaining({ destructive: true }))
  })

  it("supports custom items and the panel variant", () => {
    render(<KebabMenu items={[{ id: "pin", label: "Pin" }]} variant="panel" />)
    expect(kebabMenuVariants({ variant: "panel" })).toContain("border-border/35")
    fireEvent.click(screen.getByRole("button", { name: "Open item menu" }))
    expect(screen.getByRole("menuitem", { name: /Pin/ })).toBeTruthy()
  })

  it("example readout follows selection", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Open item menu" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Archive/ }))
    expect(screen.getByText("LAST ACTION / ARCHIVE")).toBeTruthy()
  })
})
