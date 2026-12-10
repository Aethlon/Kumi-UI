import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ExpandAll } from "./expand-all"
import Example from "./examples/expand-all"

describe("ExpandAll", () => {
  it("renders the example with a count readout", () => {
    render(<Example />)
    expect(screen.getByRole("button", { name: /expand all \(1\/2 expanded\)/i })).toBeTruthy()
    expect(screen.getByText("OPEN · 1/2")).toBeTruthy()
  })

  it("fires onExpand on activation", () => {
    const onExpand = vi.fn()
    render(<ExpandAll onExpand={onExpand} />)
    fireEvent.click(screen.getByRole("button", { name: "Expand all" }))
    expect(onExpand).toHaveBeenCalledTimes(1)
  })

  it("expands every group in the example", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /expand all/i }))
    expect(screen.getByText("OPEN · 2/2")).toBeTruthy()
    expect(screen.getByText("Tokens")).toBeTruthy()
  })

  it("honors disabled and exposes data-slot", () => {
    const { container } = render(<ExpandAll disabled />)
    expect(container.querySelector('[data-slot="expand-all"]')).toBeTruthy()
    expect((screen.getByRole("button", { name: "Expand all" }) as HTMLButtonElement).disabled).toBe(true)
  })
})
