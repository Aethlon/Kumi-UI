import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { JumpToMessage } from "./jump-to-message"

const TARGETS = [
  { id: "m1", label: "Priya — Cutover is Friday", meta: "08:42" },
  { id: "m2", label: "Marcus — Backfill finished" },
]

describe("JumpToMessage", () => {
  it("opens a menu and reports the chosen target, then closes", () => {
    const onJump = vi.fn()
    render(<JumpToMessage targets={TARGETS} onJump={onJump} />)

    fireEvent.click(screen.getByRole("button", { name: /jump to message/i }))
    fireEvent.click(screen.getByRole("menuitem", { name: /marcus — backfill/i }))

    expect(onJump).toHaveBeenCalledWith(TARGETS[1])
    expect(screen.queryByRole("menu")).toBeNull()
  })

  it("stages the floating menu through data-open/data-closed", () => {
    const { container } = render(<JumpToMessage targets={TARGETS} />)
    fireEvent.click(screen.getByRole("button", { name: /jump to message/i }))

    const menu = container.querySelector('[data-slot="jump-to-message-menu"]') as HTMLElement
    expect(menu.getAttribute("data-open")).toBe("true")
    expect(menu.className).toContain("data-open:s02-menu-in")
    expect(menu.className).toContain("data-closed:s02-menu-out")
    expect(
      container.querySelector('[data-slot="jump-to-message-backdrop"]')?.className,
    ).toContain("data-open:s02-overlay-in")

    fireEvent.keyDown(container.querySelector('[data-slot="jump-to-message"]') as Element, {
      key: "Escape",
    })
    expect(menu.getAttribute("data-closed")).toBe("true")
    expect(screen.queryByRole("menu")).toBeNull()
  })

  it("moves focus with arrow keys inside the menu", () => {
    render(<JumpToMessage targets={TARGETS} />)
    fireEvent.click(screen.getByRole("button", { name: /jump to message/i }))
    const first = screen.getByRole("menuitem", { name: /priya/i })
    const second = screen.getByRole("menuitem", { name: /marcus/i })
    first.focus()
    fireEvent.keyDown(screen.getByRole("menu"), { key: "ArrowDown" })
    expect(document.activeElement).toBe(second)
    fireEvent.keyDown(screen.getByRole("menu"), { key: "ArrowUp" })
    expect(document.activeElement).toBe(first)
    fireEvent.keyDown(screen.getByRole("menu"), { key: "End" })
    expect(screen.getByRole("menuitem", { name: /marcus/i })).toBe(document.activeElement)
  })

  it("closes on Escape without jumping", () => {
    const onJump = vi.fn()
    const { container } = render(<JumpToMessage targets={TARGETS} onJump={onJump} />)

    fireEvent.click(screen.getByRole("button", { name: /jump to message/i }))
    expect(screen.getByRole("menu")).toBeTruthy()

    fireEvent.keyDown(container.querySelector('[data-slot="jump-to-message"]') as Element, {
      key: "Escape",
    })
    expect(screen.queryByRole("menu")).toBeNull()
    expect(onJump).not.toHaveBeenCalled()
  })

  it("shows the empty label when there are no targets", () => {
    render(<JumpToMessage targets={[]} emptyLabel="Nothing to jump to." />)
    fireEvent.click(screen.getByRole("button", { name: /jump to message/i }))
    expect(screen.getByText("Nothing to jump to.")).toBeTruthy()
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<JumpToMessage targets={TARGETS} />)
    expect(container.querySelector('[data-slot="jump-to-message"]')).toBeTruthy()
  })
})
