import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { OrganizationSwitcher } from "./organization-switcher"
import Example from "./examples/organization-switcher"

describe("OrganizationSwitcher", () => {
  it("renders the example trigger with the default organization", () => {
    render(<Example />)
    expect(screen.getAllByRole("button", { name: "Switch organization" }).length).toBeGreaterThan(0)
    expect(screen.getByText("ORG · AT-01 · PRO")).toBeTruthy()
  })

  it("opens the menu, checks the active org and emits the selection", () => {
    const onValueChange = vi.fn()
    render(<OrganizationSwitcher onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Switch organization" }))
    const item = screen.getByRole("menuitemradio", { name: /kumi studio/i })
    expect(item.getAttribute("aria-checked")).toBe("false")
    fireEvent.click(item)
    expect(onValueChange).toHaveBeenCalledWith(
      "kumi",
      expect.objectContaining({ id: "kumi", name: "Kumi Studio" }),
    )
  })

  it("rotates the caret while the menu is open", () => {
    render(<OrganizationSwitcher />)
    const trigger = screen.getByRole("button", { name: "Switch organization" })
    expect(trigger.className).toContain("group")
    const rotating = Array.from(trigger.querySelectorAll("svg")).find((svg) =>
      svg.getAttribute("class")?.includes("group-data-popup-open:rotate-180"),
    )
    expect(rotating?.getAttribute("class")).toContain("group-data-popup-open:rotate-180")
    expect(rotating?.getAttribute("class")).toContain("motion-reduce:transition-none")
  })

  it("honors a controlled value and disabled trigger", () => {
    render(<OrganizationSwitcher value="northwind" disabled />)
    const trigger = screen.getByRole("button", { name: "Switch organization" })
    expect(trigger.textContent).toContain("Northwind")
    expect(trigger.getAttribute("data-slot")).toBe("organization-switcher")
    expect((trigger as HTMLButtonElement).disabled).toBe(true)
  })
})
