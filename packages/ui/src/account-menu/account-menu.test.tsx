import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AccountMenu } from "./account-menu"
import { accountMenuVariants } from "./account-menu.variants"
import Example from "./examples/account-menu"

describe("AccountMenu", () => {
  it("renders an account settings trigger", () => {
    render(<AccountMenu />)
    expect(screen.getByRole("button", { name: "Open account settings menu" })).toBeTruthy()
  })

  it("opens settings items and reports selection", () => {
    const onSelect = vi.fn()
    render(<AccountMenu onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: "Open account settings menu" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Billing/ }))
    expect(onSelect).toHaveBeenCalledWith("billing", expect.objectContaining({ label: "Billing" }))
  })

  it("fires onSignOut from the destructive item", () => {
    const onSignOut = vi.fn()
    render(<AccountMenu onSignOut={onSignOut} />)
    fireEvent.click(screen.getByRole("button", { name: "Open account settings menu" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Sign out/ }))
    expect(onSignOut).toHaveBeenCalledTimes(1)
  })

  it("supports custom items and panel variant", () => {
    render(<AccountMenu items={[{ id: "security", label: "Security" }]} variant="panel" />)
    expect(accountMenuVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("example readout follows selection", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Open account settings menu" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Appearance/ }))
    expect(screen.getByText("LAST ACTION / APPEARANCE")).toBeTruthy()
  })
})
