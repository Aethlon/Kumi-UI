import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { LoginPage } from "./login-page"
import Example from "./examples/login-page"

describe("LoginPage", () => {
  it("renders its canonical example with form and brand panel", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="login-page"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="login-page-brand"]')).toBeTruthy()
    expect(screen.getByRole("heading", { name: "Welcome back" })).toBeTruthy()
    expect(screen.getByLabelText("Email")).toBeTruthy()
    expect(screen.getByText("99.98%")).toBeTruthy()
  })

  it("submits through the composed login form", () => {
    const onSubmit = vi.fn()
    render(<LoginPage onSubmit={onSubmit} />)
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "miko@workspace.com" } })
    fireEvent.change(screen.getByLabelText("Password"), { target: { value: "correct horse" } })
    fireEvent.click(screen.getByRole("button", { name: /Sign in/ }))
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ email: "miko@workspace.com" }),
    )
    expect(screen.getAllByText("Welcome back")).toHaveLength(2)
    expect(screen.getByText(/Signed in as/)).toBeTruthy()
  })

  it("points the footer switch link at the signup route", () => {
    render(<LoginPage footerHref="/signup" footerLabel="Join now" />)
    const link = screen.getByRole("link", { name: "Join now" })
    expect(link.getAttribute("href")).toBe("/signup")
  })

  it("accepts a custom heading and stats", () => {
    render(
      <LoginPage
        heading="Back so soon?"
        stats={[{ label: "Agents", value: "42" }]}
      />,
    )
    expect(screen.getByRole("heading", { name: "Back so soon?" })).toBeTruthy()
    expect(screen.getByText("42")).toBeTruthy()
  })

  it("staggers the telemetry stats and pops changed values", () => {
    const { container } = render(<LoginPage />)
    const list = container.querySelector("dl")
    expect(list?.className).toContain("s02-list-in")
    expect(container.querySelector("dd")?.className).toContain("s02-pop-in")
  })

  it("parks the living example under reduced motion and hands it over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")

    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
