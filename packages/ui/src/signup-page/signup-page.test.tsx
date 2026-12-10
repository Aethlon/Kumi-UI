import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SignupPage } from "./signup-page"
import Example from "./examples/signup-page"

describe("SignupPage", () => {
  it("renders its canonical example with form and brand panel", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="signup-page"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="signup-page-brand"]')).toBeTruthy()
    expect(screen.getByRole("heading", { name: "Create your account" })).toBeTruthy()
    expect(screen.getByLabelText("Full name")).toBeTruthy()
    expect(screen.getByText("12,408")).toBeTruthy()
  })

  it("submits through the composed signup form", () => {
    const onSubmit = vi.fn()
    render(<SignupPage onSubmit={onSubmit} />)
    fireEvent.change(screen.getByLabelText("Full name"), { target: { value: "Miko Kato" } })
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "miko@workspace.com" } })
    fireEvent.change(screen.getByLabelText("Password"), { target: { value: "Password1!" } })
    fireEvent.change(screen.getByLabelText("Confirm password"), {
      target: { value: "Password1!" },
    })
    fireEvent.click(screen.getByRole("checkbox", { name: /I agree to the/ }))
    fireEvent.click(screen.getByRole("button", { name: /Create account/ }))
    expect(onSubmit).toHaveBeenCalledWith({
      name: "Miko Kato",
      email: "miko@workspace.com",
      password: "Password1!",
    })
    expect(screen.getByText("Account created")).toBeTruthy()
  })

  it("points the footer switch link at the sign-in route", () => {
    render(<SignupPage footerHref="/login" footerLabel="Log in" />)
    expect(screen.getByRole("link", { name: "Log in" }).getAttribute("href")).toBe("/login")
  })
})
