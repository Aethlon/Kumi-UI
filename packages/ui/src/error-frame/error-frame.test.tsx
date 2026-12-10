import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ErrorFrame } from "./error-frame"
import Example from "./examples/error-frame"

describe("ErrorFrame", () => {
  it("renders its signal label, heading and copy", () => {
    const { container } = render(<ErrorFrame>Could not reach the relay.</ErrorFrame>)
    expect(container.querySelector('[data-slot="error-frame-signal"]')).toBeTruthy()
    expect(screen.getByText("Error")).toBeTruthy()
    expect(screen.getByText("Something went wrong")).toBeTruthy()
    expect(screen.getByText("Could not reach the relay.")).toBeTruthy()
  })

  it("fires onAction from the built-in action button", () => {
    const onAction = vi.fn()
    render(
      <ErrorFrame onAction={onAction} actionLabel="Try again">
        Could not reach the relay.
      </ErrorFrame>,
    )
    fireEvent.click(screen.getByRole("button", { name: "Try again" }))
    expect(onAction).toHaveBeenCalledTimes(1)
  })

  it("hands the living example over after a retry and counts it", () => {
    const { container } = render(<Example />)
    const stage = container.firstElementChild as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByText("Frame default / Attempts 00")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Try again" }))
    expect(screen.getByText("Frame default / Attempts 01")).toBeTruthy()
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("renders the quiet variant without card chrome", () => {
    const { container } = render(<ErrorFrame variant="quiet">Quiet body</ErrorFrame>)
    const frame = container.querySelector('[data-slot="error-frame"]') as HTMLElement
    expect(frame.className).toContain("border-border/35")
    expect(frame.className).toContain("bg-transparent")
  })
})
