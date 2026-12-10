import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ProgressNav } from "./progress-nav"

const items = [
  { id: "a", label: "Workspace" },
  { id: "b", label: "Relay" },
  { id: "c", label: "Launch" },
]

describe("ProgressNav", () => {
  it("derives the percentage from the current index", () => {
    render(<ProgressNav items={items} current={1} />)
    const bar = screen.getByRole("progressbar")
    expect(bar).toHaveAttribute("aria-valuenow", "50")
    expect(screen.getByText(/01|02 \/ 03 - 50%/)).toBeTruthy()
  })

  it("marks the current item and calls onSelect", () => {
    const onSelect = vi.fn()
    render(<ProgressNav items={items} current={1} onSelect={onSelect} />)
    const current = screen.getByRole("button", { name: /relay/i })
    expect(current).toHaveAttribute("aria-current", "step")
    fireEvent.click(screen.getByRole("button", { name: /workspace/i }))
    expect(onSelect).toHaveBeenCalledWith(0, items[0])
  })

  it("honours an explicit value override", () => {
    render(<ProgressNav items={items} current={0} value={25} />)
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "25")
  })
})
