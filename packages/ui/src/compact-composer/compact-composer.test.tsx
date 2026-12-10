import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CompactComposer } from "./compact-composer"

describe("CompactComposer", () => {
  it("renders its slim header, ready dot and counter", () => {
    render(<CompactComposer label="Handoff note" />)
    expect(screen.getByText("Handoff note")).toBeTruthy()
    expect(screen.getByText("READY")).toBeTruthy()
    expect(screen.getByText(/ENTER SENDS/)).toBeTruthy()
  })

  it("submits the trimmed message", () => {
    const onSubmit = vi.fn()
    render(<CompactComposer onSubmit={onSubmit} />)
    fireEvent.change(screen.getByLabelText("Prompt"), { target: { value: "picked up" } })
    fireEvent.click(screen.getByRole("button", { name: "Send message" }))
    expect(onSubmit).toHaveBeenCalledWith("picked up")
  })

  it("tweens the status dot and swaps the printed word when disabled", () => {
    const { container, rerender } = render(<CompactComposer />)
    let root = container.querySelector('[data-slot="compact-composer"]')
    expect(root?.getAttribute("data-state")).toBe("idle")
    expect(root?.className).toContain("motion-reduce:transition-none")
    rerender(<CompactComposer disabled />)
    root = container.querySelector('[data-slot="compact-composer"]')
    expect(root?.getAttribute("data-state")).toBe("disabled")
    expect(root?.getAttribute("data-disabled")).toBe("true")
    expect(screen.getByText("DISABLED")).toBeTruthy()
    expect(screen.queryByText("READY")).toBeNull()
  })
})
