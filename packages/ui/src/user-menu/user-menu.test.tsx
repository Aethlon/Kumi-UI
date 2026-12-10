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
    expect(screen.getByText("LAST ACTION / PROFILE")).toBeTruthy()
  })
})
