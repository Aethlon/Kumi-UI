import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { JumpTo } from "./jump-to"
import { jumpToVariants } from "./jump-to.variants"
import Example from "./examples/jump-to"

const ITEMS = [
  { id: "billing", label: "Billing" },
  { id: "team", label: "Team members" },
]

describe("JumpTo", () => {
  it("renders a labelled select-style trigger with the placeholder", () => {
    render(<JumpTo items={ITEMS} label="Jump to setting" />)
    expect(screen.getByText("Jump to setting")).toBeTruthy()
    const trigger = screen.getByRole("button", { name: "Jump to setting" })
    expect(trigger.textContent).toContain("Select destination")
  })

  it("selects a destination from the menu", () => {
    const onJump = vi.fn()
    render(<JumpTo items={ITEMS} label="Jump to" onJump={onJump} />)
    fireEvent.click(screen.getByRole("button", { name: "Jump to" }))
    fireEvent.click(screen.getByRole("menuitemradio", { name: /Team members/ }))
    expect(screen.getByRole("button", { name: "Jump to" }).textContent).toContain("Team members")
    expect(onJump).toHaveBeenCalledTimes(1)
  })

  it("expands the trigger, rotates the chevron and gives items 44px touch rows", () => {
    render(<JumpTo items={ITEMS} label="Jump to" />)
    const trigger = screen.getByRole("button", { name: "Jump to" })
    fireEvent.click(trigger)
    expect(trigger.getAttribute("aria-expanded")).toBe("true")
    const rotated = Array.from(trigger.querySelectorAll("svg")).some((icon) =>
      icon.getAttribute("class")?.includes("rotate-180"),
    )
    expect(rotated).toBe(true)
    expect(screen.getByRole("menuitemradio", { name: /Billing/ }).className).toContain("min-h-11")
  })

  it("supports controlled value and panel variant", () => {
    render(<JumpTo items={ITEMS} label="Jump to" value="team" variant="panel" />)
    expect(screen.getByRole("button", { name: "Jump to" }).textContent).toContain("Team members")
    expect(jumpToVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("example readout follows selection", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Jump to setting" }))
    fireEvent.click(screen.getByRole("menuitemradio", { name: /API keys/ }))
    expect(screen.getByText("SETTING / API-KEYS")).toBeTruthy()
  })
})
