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
