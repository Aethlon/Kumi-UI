import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { HumanInputRequest } from "./human-input-request"

describe("human-input-request", () => {
  it("renders the prompt with a disabled send button until text is typed", () => {
    render(<HumanInputRequest prompt="Restart the relay?" />)
    expect(screen.getByText("Restart the relay?")).toBeTruthy()
    expect((screen.getByRole("button", { name: "Send" }) as HTMLButtonElement).disabled).toBe(true)
  })

  it("submits on Enter and returns through Undo", () => {
    const onSubmit = vi.fn()
    const { container } = render(<HumanInputRequest prompt="Restart the relay?" onSubmit={onSubmit} />)
    const field = screen.getByLabelText("Your answer")
    fireEvent.change(field, { target: { value: "Yes, restart it" } })
    fireEvent.keyDown(field, { key: "Enter" })
    expect(onSubmit).toHaveBeenCalledWith("Yes, restart it")
    expect(screen.getByText(/Sent ·/)).toBeTruthy()
    expect(container.querySelector('[data-slot="human-input-request"]')?.getAttribute("data-state")).toBe("sent")

    fireEvent.click(screen.getByRole("button", { name: "Undo" }))
    expect(screen.getByLabelText("Your answer")).toBeTruthy()
  })

  it("stages the sent state and keeps motion reduced-safe", () => {
    const { container } = render(<HumanInputRequest prompt="Restart the relay?" />)
    expect(container.firstElementChild?.className).toContain("s02-reveal")
    fireEvent.change(screen.getByLabelText("Your answer"), { target: { value: "Now" } })
    fireEvent.click(screen.getByRole("button", { name: "Send" }))
    expect(container.firstElementChild?.className).toContain("s02-pop-in")
    expect(container.innerHTML).toContain("motion-reduce:animate-none")
    expect(screen.getByRole("button", { name: "Undo" }).className).toContain("min-h-11")
  })
})
