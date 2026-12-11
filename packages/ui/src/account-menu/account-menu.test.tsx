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
    expect(screen.getByText(/LAST ACTION \/ APPEARANCE/)).toBeTruthy()
  })

  it("exposes popup-open state and caps the menu at the viewport width", () => {
    const { container } = render(<AccountMenu />)
    const trigger = screen.getByRole("button", { name: "Open account settings menu" })
    expect(trigger.getAttribute("aria-expanded")).not.toBe("true")
    fireEvent.click(trigger)
    expect(trigger.getAttribute("aria-expanded")).toBe("true")
    const popup = container.ownerDocument.querySelector('[data-slot="dropdown-menu-content"]')
    expect(popup?.className).toContain("data-open:s02-menu-in")
    expect(popup?.className).toContain("max-w-[calc(100vw-1.5rem)]")
    expect(popup?.className).toContain("overscroll-contain")
  })

  it("gives menu items a 44px coarse-pointer target and a tweened chevron", () => {
    render(<AccountMenu />)
    const trigger = screen.getByRole("button", { name: "Open account settings menu" })
    const chevron = trigger.querySelector("svg:last-of-type") ?? trigger.querySelectorAll("svg")[1]
    expect(chevron?.getAttribute("class") ?? "").toContain("transition-transform")
    fireEvent.click(trigger)
    expect(screen.getByRole("menuitem", { name: /Billing/ }).className).toContain(
      "pointer-coarse:min-h-11",
    )
  })
})
