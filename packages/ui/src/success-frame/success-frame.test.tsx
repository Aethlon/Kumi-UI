import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SuccessFrame } from "./success-frame"
import Example from "./examples/success-frame"

describe("SuccessFrame", () => {
  it("renders its signal label, heading and copy", () => {
    const { container } = render(<SuccessFrame>Your changes are live.</SuccessFrame>)
    expect(container.querySelector('[data-slot="success-frame-signal"]')).toBeTruthy()
    expect(screen.getByText("Success")).toBeTruthy()
    expect(screen.getByText("All done")).toBeTruthy()
    expect(screen.getByText("Your changes are live.")).toBeTruthy()
  })

  it("fires onAction from the built-in action button", () => {
    const onAction = vi.fn()
    render(
      <SuccessFrame onAction={onAction} actionLabel="Continue">
        Your changes are live.
      </SuccessFrame>,
    )
    fireEvent.click(screen.getByRole("button", { name: "Continue" }))
    expect(onAction).toHaveBeenCalledTimes(1)
  })

  it("switches frame variant and counts actions in the example", () => {
    render(<Example />)
    expect(screen.getByText("Frame default / Continues 00")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "quiet" }))
    expect(screen.getByText("Frame quiet / Continues 00")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Continue" }))
    expect(screen.getByText("Frame quiet / Continues 01")).toBeTruthy()
  })

  it("renders the quiet variant without card chrome", () => {
    const { container } = render(<SuccessFrame variant="quiet">Quiet body</SuccessFrame>)
    const frame = container.querySelector('[data-slot="success-frame"]') as HTMLElement
    expect(frame.className).toContain("border-border/35")
    expect(frame.className).toContain("bg-transparent")
  })
})
