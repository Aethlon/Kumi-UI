import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { EmailInput } from "./email-input"

describe("EmailInput", () => {
  it("renders a labelled email input", () => {
    render(<EmailInput label="Email" required />)
    const input = screen.getByLabelText(/Email/) as HTMLInputElement
    expect(input.type).toBe("email")
    expect(input.inputMode).toBe("email")
  })

  it("marks invalid values after blur with a linked error", () => {
    render(<EmailInput label="Email" required hint="Sign-in only." />)
    const input = screen.getByLabelText(/Email/)
    fireEvent.change(input, { target: { value: "not-an-email" } })
    fireEvent.blur(input)
    expect(input.getAttribute("aria-invalid")).toBe("true")
    expect(screen.getByRole("alert").textContent).toContain("valid email")
    expect(input.getAttribute("aria-describedby")).toBe(screen.getByRole("alert").id)
  })

  it("accepts a valid address and reports keystrokes", () => {
    const onValueChange = vi.fn()
    render(<EmailInput label="Email" onValueChange={onValueChange} />)
    const input = screen.getByLabelText(/Email/)
    fireEvent.change(input, { target: { value: "ada@example.com" } })
    fireEvent.blur(input)
    expect(input.getAttribute("aria-invalid")).toBeFalsy()
    expect(onValueChange).toHaveBeenCalledWith("ada@example.com")
  })

  it("exposes idle/valid/invalid state with a staged message and 44px input", () => {
    const { container } = render(<EmailInput label="Email" required hint="Sign-in only." />)
    const root = container.querySelector('[data-slot="email-input"]')
    const input = screen.getByLabelText(/Email/)
    expect(root?.getAttribute("data-state")).toBe("idle")
    expect(input.className).toContain("min-h-11")
    expect(screen.getByText("(required)")).toBeTruthy()
    fireEvent.change(input, { target: { value: "ada@example.com" } })
    expect(root?.getAttribute("data-state")).toBe("valid")
    expect(container.querySelector('[data-slot="email-input-status-icon"]')?.className).toContain("s02-pop-in")
    fireEvent.change(input, { target: { value: "bad" } })
    fireEvent.blur(input)
    expect(root?.getAttribute("data-state")).toBe("invalid")
    expect(container.querySelector('[data-slot="email-input-message"]')?.className).toContain("grid-rows-[1fr]")
  })

  it("flags an empty required field after blur", () => {
    render(<EmailInput label="Email" required />)
    const input = screen.getByLabelText(/Email/)
    fireEvent.blur(input)
    expect(screen.getByRole("alert").textContent).toContain("email address")
  })
})
