import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { LoginForm } from "./login-form"
import Example from "./examples/login-form"

describe("LoginForm", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="login-form"]')).toBeTruthy()
    expect(screen.getByLabelText("Email")).toBeTruthy()
    expect(screen.getByLabelText("Password")).toBeTruthy()
    expect(screen.getByRole("button", { name: /Sign in/ })).toBeTruthy()
  })

  it("shows both errors on an empty submit", () => {
    render(<LoginForm />)
    fireEvent.click(screen.getByRole("button", { name: /Sign in/ }))
    expect(screen.getByText("Enter a valid email address.")).toBeTruthy()
    expect(screen.getByText("Enter your password.")).toBeTruthy()
    expect(screen.getByLabelText("Email").getAttribute("aria-invalid")).toBe("true")
  })

  it("rejects a malformed email but accepts the password", () => {
    render(<LoginForm />)
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "not-an-email" } })
    fireEvent.change(screen.getByLabelText("Password"), { target: { value: "hunter2hunter" } })
    fireEvent.click(screen.getByRole("button", { name: /Sign in/ }))
    expect(screen.getByText("Enter a valid email address.")).toBeTruthy()
    expect(screen.queryByText("Enter your password.")).toBeNull()
  })

  it("toggles password visibility", () => {
    render(<LoginForm />)
    const password = screen.getByLabelText("Password")
    expect(password.getAttribute("type")).toBe("password")
    fireEvent.click(screen.getByRole("button", { name: "Show password" }))
    expect(password.getAttribute("type")).toBe("text")
    fireEvent.click(screen.getByRole("button", { name: "Hide password" }))
    expect(password.getAttribute("type")).toBe("password")
  })

  it("submits valid values and shows the success state", () => {
    const onSubmit = vi.fn()
    render(<LoginForm onSubmit={onSubmit} />)
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: " miko@workspace.com " } })
    fireEvent.change(screen.getByLabelText("Password"), { target: { value: "correct horse" } })
    fireEvent.click(screen.getByRole("checkbox", { name: "Remember me" }))
    fireEvent.click(screen.getByRole("button", { name: /Sign in/ }))
    expect(onSubmit).toHaveBeenCalledWith({
      email: "miko@workspace.com",
      password: "correct horse",
      remember: false,
    })
    expect(screen.getByText("Welcome back")).toBeTruthy()
    expect(screen.getByText("miko@workspace.com")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Use a different account" }))
    expect(screen.getByLabelText("Password")).toBeTruthy()
  })
})
describe("LoginForm defaults, staged errors and success", () => {
  it("seeds uncontrolled fields from the default props", () => {
    render(<LoginForm defaultEmail="miko@workspace.com" defaultPassword="correct horse" defaultRemember={false} />)
    expect((screen.getByLabelText("Email") as HTMLInputElement).value).toBe("miko@workspace.com")
    expect((screen.getByLabelText("Password") as HTMLInputElement).value).toBe("correct horse")
    expect((screen.getByRole("checkbox", { name: "Remember me" }) as HTMLButtonElement).getAttribute("aria-checked")).toBe("false")
  })

  it("stages field errors open on an empty submit and closed before it", () => {
    const { container, rerender } = render(<LoginForm />)
    expect(container.querySelector('[data-slot="login-form-email-feedback"]')?.getAttribute("data-closed")).toBe("true")
    fireEvent.click(screen.getByRole("button", { name: /Sign in/ }))
    const emailFeedback = container.querySelector('[data-slot="login-form-email-feedback"]')
    expect(emailFeedback?.getAttribute("data-open")).toBe("true")
    expect(emailFeedback?.className).toContain("[grid-template-rows:1fr]")
    expect(container.querySelector('[data-slot="login-form-password-feedback"]')?.getAttribute("data-open")).toBe("true")
    rerender(<LoginForm />)
  })

  it("stages the success surface in with the dialog entrance", () => {
    const { container } = render(<LoginForm defaultEmail="miko@workspace.com" defaultPassword="correct horse" />)
    fireEvent.click(screen.getByRole("button", { name: /Sign in/ }))
    const success = container.querySelector('[data-slot="login-form-success"]')
    expect(success?.className).toContain("s02-dialog-in")
    expect(screen.getByText("Welcome back")).toBeTruthy()
  })
})
