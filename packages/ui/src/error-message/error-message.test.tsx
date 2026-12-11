import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ErrorMessage } from "./error-message"

describe("ErrorMessage", () => {
  it("renders the error message inside an alert bubble", () => {
    render(<ErrorMessage title="Couldn't send" message="The relay dropped the packet." />)
    expect(screen.getByText("Couldn't send")).toBeTruthy()
    expect(screen.getByText("The relay dropped the packet.")).toBeTruthy()
    expect(screen.getByRole("alert")).toBeTruthy()
    expect(screen.queryByText("08:43")).toBeNull()
  })

  it("renders sender and dotmatrix time in the header", () => {
    render(<ErrorMessage sender="You" time="08:43" message="Failed" />)
    expect(screen.getByText("You")).toBeTruthy()
    expect(screen.getByText("08:43")).toBeTruthy()
  })

  it("calls onRetry when the retry action is pressed", () => {
    const onRetry = vi.fn()
    render(<ErrorMessage message="Failed" onRetry={onRetry} />)
    fireEvent.click(screen.getByRole("button", { name: /retry/i }))
    expect(onRetry).toHaveBeenCalledTimes(1)
  })

  it("renders no retry action without a handler", () => {
    render(<ErrorMessage message="Failed" />)
    expect(screen.queryByRole("button")).toBeNull()
  })

  it("prints the severity word for assistive tech and sizes retry for touch", () => {
    render(<ErrorMessage message="Failed" onRetry={() => undefined} />)
    expect(screen.getByText("Error:")).toBeTruthy()
    const retry = screen.getByRole("button", { name: /retry/i })
    expect(retry.className).toContain("min-h-11")
    expect(retry.className).toContain("transition-colors")
  })

  it("marks the muted tone on the root with its own printed word", () => {
    const { container } = render(<ErrorMessage tone="muted" message="Heads up" />)
    expect(container.querySelector('[data-slot="error-message"]')?.getAttribute("data-tone")).toBe("muted")
    expect(screen.getByText("Heads up:")).toBeTruthy()
  })

  it("prefers children over the message prop", () => {
    render(<ErrorMessage message="fallback">inline copy</ErrorMessage>)
    expect(screen.getByText("inline copy")).toBeTruthy()
    expect(screen.queryByText("fallback")).toBeNull()
  })
})
