import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { InfoFrame } from "./info-frame"
import Example from "./examples/info-frame"

describe("InfoFrame", () => {
  it("renders its signal label, heading and copy", () => {
    const { container } = render(<InfoFrame>Shortcuts follow your layout.</InfoFrame>)
    expect(container.querySelector('[data-slot="info-frame-signal"]')).toBeTruthy()
    expect(screen.getByText("Info")).toBeTruthy()
    expect(screen.getByText("Good to know")).toBeTruthy()
    expect(screen.getByText("Shortcuts follow your layout.")).toBeTruthy()
  })

  it("fires onAction from the built-in action button", () => {
    const onAction = vi.fn()
    render(
      <InfoFrame onAction={onAction} actionLabel="Got it">
        Shortcuts follow your layout.
      </InfoFrame>,
    )
    fireEvent.click(screen.getByRole("button", { name: "Got it" }))
    expect(onAction).toHaveBeenCalledTimes(1)
  })

  it("switches frame variant and counts actions in the example", () => {
    render(<Example />)
    expect(screen.getByText("Frame default / Reads 00")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "quiet" }))
    expect(screen.getByText("Frame quiet / Reads 00")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Got it" }))
    expect(screen.getByText("Frame quiet / Reads 01")).toBeTruthy()
  })

  it("renders the quiet variant without card chrome", () => {
    const { container } = render(<InfoFrame variant="quiet">Quiet body</InfoFrame>)
    const frame = container.querySelector('[data-slot="info-frame"]') as HTMLElement
    expect(frame.className).toContain("border-border/35")
    expect(frame.className).toContain("bg-transparent")
  })
})
