import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SignupForm } from "./signup-form"
import Example from "./examples/signup-form"

function fillValidForm() {
  fireEvent.change(screen.getByLabelText("Full name"), { target: { value: "Miko Kato" } })
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: "miko@workspace.com" } })
  fireEvent.change(screen.getByLabelText("Password"), { target: { value: "Password1!" } })
  fireEvent.change(screen.getByLabelText("Confirm password"), { target: { value: "Password1!" } })
}

describe("SignupForm", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="signup-form"]')).toBeTruthy()
    expect(screen.getByLabelText("Full name")).toBeTruthy()
    expect(screen.getByLabelText("Confirm password")).toBeTruthy()
    expect(screen.getByText("Too weak")).toBeTruthy()
  })

  it("scores password strength as the user types", () => {
    render(<SignupForm />)
    fireEvent.change(screen.getByLabelText("Password"), { target: { value: "Password1!" } })
    expect(screen.getByText("Strong")).toBeTruthy()
    const meter = screen.getByRole("progressbar", { name: "Password strength" })
    expect(meter.getAttribute("aria-valuenow")).toBe("4")
    expect(meter.getAttribute("data-strength")).toBe("4")
    expect(meter.getAttribute("aria-valuetext")).toBe("Strong")
  })

  it("reveals field errors through the grid-rows message container", () => {
    const { container } = render(<SignupForm />)
    const messages = [...container.querySelectorAll('[data-slot="signup-form-message"]')] as HTMLElement[]
    expect(messages.length).toBeGreaterThanOrEqual(5)
    expect(messages.every((message) => message.getAttribute("data-open") === null)).toBe(true)
    fireEvent.click(screen.getByRole("button", { name: /Create account/ }))
    expect(messages.some((message) => message.getAttribute("data-open") === "true")).toBe(true)
  })

  it("renders the living example with an autoplay state", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-autoplay]")).toBeTruthy()
  })

  it("rejects a mismatched confirmation and unchecked terms", () => {
    render(<SignupForm />)
    fillValidForm()
    fireEvent.change(screen.getByLabelText("Confirm password"), {
      target: { value: "Password2!" },
    })
    fireEvent.click(screen.getByRole("button", { name: /Create account/ }))
    expect(screen.getByText("Passwords do not match.")).toBeTruthy()
    expect(screen.getByText("Accept the terms to continue.")).toBeTruthy()
  })

  it("requires a name, email, and 8-character password", () => {
    render(<SignupForm />)
    fireEvent.click(screen.getByRole("button", { name: /Create account/ }))
    expect(screen.getByText("Enter your name.")).toBeTruthy()
    expect(screen.getByText("Enter a valid email address.")).toBeTruthy()
    expect(screen.getByText("Use at least 8 characters.")).toBeTruthy()
  })

  it("creates the account on a valid submit", () => {
    const onSubmit = vi.fn()
    const { container } = render(<SignupForm onSubmit={onSubmit} />)
    fillValidForm()
    fireEvent.click(screen.getByRole("checkbox", { name: /I agree to the/ }))
    fireEvent.click(screen.getByRole("button", { name: /Create account/ }))
    expect(onSubmit).toHaveBeenCalledWith({
      name: "Miko Kato",
      email: "miko@workspace.com",
      password: "Password1!",
    })
    expect(screen.getByText("Account created")).toBeTruthy()
    expect(screen.getByText("miko@workspace.com")).toBeTruthy()
    const success = container.querySelector('[data-slot="signup-form"]') as HTMLElement
    expect(success.getAttribute("data-state")).toBe("success")
    expect(success.className).toContain("s02-pop-in")
  })
})
