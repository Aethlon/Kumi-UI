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
})
