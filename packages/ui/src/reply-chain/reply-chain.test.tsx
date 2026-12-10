import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ReplyChain } from "./reply-chain"

const ITEMS = [
  { id: "a", author: "Mira", text: "First", time: "09:10" },
  { id: "b", author: "You", text: "Second", time: "09:12" },
]

describe("ReplyChain", () => {
  it("renders ordered items with depth labels and last as current", () => {
    const { container } = render(<ReplyChain items={ITEMS} />)
    expect(screen.getByText("First")).toBeTruthy()
    expect(screen.getByText("Second")).toBeTruthy()
    expect(screen.getByText(/depth 01/i)).toBeTruthy()
    expect(container.querySelector('[data-current="true"]')?.textContent).toContain("Second")
  })
  it("selects an item when interactive", () => {
    const onSelect = vi.fn()
    render(<ReplyChain items={ITEMS} currentId="a" onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /Second/ }))
    expect(onSelect).toHaveBeenCalledWith("b")
  })
  it("renders children when no items are given", () => {
    render(<ReplyChain><p>Fallback chain</p></ReplyChain>)
    expect(screen.getByText("Fallback chain")).toBeTruthy()
  })
})
