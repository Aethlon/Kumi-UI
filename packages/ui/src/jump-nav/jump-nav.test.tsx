import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { JumpNav } from "./jump-nav"
import { jumpNavVariants } from "./jump-nav.variants"
import Example from "./examples/jump-nav"

const ITEMS = [
  { id: "overview", label: "Overview", href: "/overview" },
  { id: "runs", label: "Runs", href: "/runs" },
]

describe("JumpNav", () => {
  it("renders a jump trigger showing the current destination", () => {
    render(<JumpNav items={ITEMS} defaultValue="runs" />)
    expect(screen.getByRole("button", { name: /Jump to Runs/ })).toBeTruthy()
  })

  it("opens a radio menu and jumps on selection", () => {
    const onJump = vi.fn()
    render(<JumpNav items={ITEMS} defaultValue="runs" onJump={onJump} />)
    fireEvent.click(screen.getByRole("button", { name: /Jump to Runs/ }))
    fireEvent.click(screen.getByRole("menuitemradio", { name: /Overview/ }))
    expect(onJump).toHaveBeenCalledTimes(1)
    expect(screen.getByRole("button", { name: /Jump to Overview/ })).toBeTruthy()
  })

  it("expands the trigger, rotates the chevron and gives items 44px touch rows", () => {
    render(<JumpNav items={ITEMS} defaultValue="runs" />)
    const trigger = screen.getByRole("button", { name: /Jump to Runs/ })
    fireEvent.click(trigger)
    expect(trigger.getAttribute("aria-expanded")).toBe("true")
    const rotated = Array.from(trigger.querySelectorAll("svg")).some((icon) =>
      icon.getAttribute("class")?.includes("rotate-180"),
    )
    expect(rotated).toBe(true)
    const item = screen.getByRole("menuitemradio", { name: /Overview/ })
    expect(item.className).toContain("min-h-11")
  })

  it("supports panel variant classes", () => {
    expect(jumpNavVariants({ variant: "panel" })).toContain("border-border/35")
    expect(jumpNavVariants({ size: "sm" })).toContain("text-xs")
  })

  it("example readout follows the chosen destination", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Jump to Runs/ }))
    fireEvent.click(screen.getByRole("menuitemradio", { name: /Agents/ }))
    expect(screen.getByText("DESTINATION / AGENTS")).toBeTruthy()
  })
})
