import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { WarningFrame } from "./warning-frame"
import Example from "./examples/warning-frame"

describe("WarningFrame", () => {
  it("renders the amber signal dot, label and copy", () => {
    const { container } = render(<WarningFrame>Certificate expires soon.</WarningFrame>)
    expect(container.querySelector('[data-slot="warning-frame-signal"]')).toBeTruthy()
    expect(screen.getByText("Attention needed")).toBeTruthy()
    expect(screen.getByText("Certificate expires soon.")).toBeTruthy()
  })

  it("fires onAction from the built-in action button", () => {
    const onAction = vi.fn()
    render(
      <WarningFrame onAction={onAction} actionLabel="Acknowledge">
        Certificate expires soon.
      </WarningFrame>,
    )
    fireEvent.click(screen.getByRole("button", { name: "Acknowledge" }))
    expect(onAction).toHaveBeenCalledTimes(1)
  })

  it("toggles acknowledgement state in the example", () => {
    render(<Example />)
    expect(screen.getByText("State pending")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Acknowledge" }))
    expect(screen.getByText("State acknowledged")).toBeTruthy()
    expect(screen.getByText("Acknowledged")).toBeTruthy()
  })

  it("renders the quiet variant without card chrome", () => {
    const { container } = render(<WarningFrame variant="quiet">Quiet body</WarningFrame>)
    const frame = container.querySelector('[data-slot="warning-frame"]') as HTMLElement
    expect(frame.className).toContain("border-border/35")
    expect(frame.className).toContain("bg-transparent")
  })
})
