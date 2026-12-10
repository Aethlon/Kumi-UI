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
