import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ShareMenu } from "./share-menu"
import { shareMenuVariants } from "./share-menu.variants"
import Example from "./examples/share-menu"

describe("ShareMenu", () => {
  it("opens destinations and reports selection", () => {
    const onSelect = vi.fn()
    render(<ShareMenu shareUrl="https://example.test/r" onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: "Open share menu" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Share via email/ }))
    expect(onSelect).toHaveBeenCalledWith("email", expect.objectContaining({ label: "Share via email" }))
  })

  it("shows copied feedback after copy-link", () => {
    render(<ShareMenu shareUrl="https://example.test/r" />)
    fireEvent.click(screen.getByRole("button", { name: "Open share menu" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Copy link/ }))
    expect(screen.getByRole("button", { name: "Open share menu" }).textContent).toContain("Copied")
  })

  it("supports the panel variant", () => {
    render(<ShareMenu variant="panel" />)
    expect(shareMenuVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("example readout follows selection", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Open share menu" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Copy embed code/ }))
    expect(screen.getByText("CHANNEL / EMBED")).toBeTruthy()
  })
})
