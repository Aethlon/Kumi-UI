import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { UserMenu } from "./user-menu"
import { userMenuVariants } from "./user-menu.variants"
import Example from "./examples/user-menu"

const USER = { name: "Ada Lovelace", email: "ada@example.com", role: "Admin" }

describe("UserMenu", () => {
  it("renders an avatar trigger with the user name", () => {
    render(<UserMenu user={USER} />)
    expect(screen.getByRole("button", { name: /Account menu for Ada Lovelace/ })).toBeTruthy()
    expect(screen.getByText("AL")).toBeTruthy()
  })

  it("opens the profile menu and reports selections", () => {
    const onSelect = vi.fn()
    render(<UserMenu user={USER} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /Account menu for Ada Lovelace/ }))
    expect(screen.getByRole("menuitem", { name: /Profile/ })).toBeTruthy()
    fireEvent.click(screen.getByRole("menuitem", { name: /Settings/ }))
    expect(onSelect).toHaveBeenCalledWith("settings", expect.objectContaining({ label: "Settings" }))
  })

  it("fires onSignOut from the destructive item", () => {
    const onSignOut = vi.fn()
    render(<UserMenu user={USER} onSignOut={onSignOut} />)
    fireEvent.click(screen.getByRole("button", { name: /Account menu for Ada Lovelace/ }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Sign out/ }))
    expect(onSignOut).toHaveBeenCalledTimes(1)
  })

  it("supports panel variant classes", () => {
    expect(userMenuVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("example readout follows selection", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Account menu for Ada Lovelace/ }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Profile/ }))
    expect(screen.getByText(/LAST ACTION \/ PROFILE/)).toBeTruthy()
  })

  it("supports controlled open state and reports onOpenChange", () => {
    const onOpenChange = vi.fn()
    render(<UserMenu user={USER} open onOpenChange={onOpenChange} />)
    const trigger = screen.getByRole("button", { name: /Account menu for Ada Lovelace/ })
    expect(trigger.getAttribute("aria-expanded")).toBe("true")
    expect(screen.getByRole("menuitem", { name: /Profile/ })).toBeTruthy()
    const menu = screen.getByRole("menu")
    expect(menu.className).toContain("max-w-[calc(100vw-1.5rem)]")
    expect(menu.className).toContain("pointer-coarse:[&_[data-slot=dropdown-menu-item]]:min-h-11")
  })

  it("rotates the trigger chevron when the popup is open", () => {
    render(<UserMenu user={USER} open />)
    const trigger = screen.getByRole("button", { name: /Account menu for Ada Lovelace/ })
    const chevron = trigger.querySelector("svg")
    expect(chevron?.getAttribute("class") ?? "").toContain("group-data-popup-open:rotate-180")
    expect(trigger.className).toContain("min-h-11")
  })

  it("living example carries the autoplay hook", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay]')).toBeTruthy()
  })
})
