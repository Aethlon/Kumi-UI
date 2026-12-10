import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { SignupPage } from "./signup-page"
import Example from "./examples/signup-page"

/* jsdom has no real media query list; this stub lets a test choose whether the
   user prefers reduced motion while autoplay is exercised. */
function mockReducedMotion(reduced: boolean) {
  const original = window.matchMedia
  window.matchMedia = ((query: string) => ({
    matches: reduced && query.includes("prefers-reduced-motion"),
    media: query,
    onchange: null,
    addListener: () => undefined,
    removeListener: () => undefined,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    dispatchEvent: () => false,
  })) as typeof window.matchMedia
  return () => {
    window.matchMedia = original
  }
}

afterEach(() => {
  vi.useRealTimers()
})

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

  it("living example autoplays the stats, pauses on hover and hands over", () => {
    vi.useFakeTimers()
    const restore = mockReducedMotion(false)
    try {
      const { container } = render(<Example />)
      const root = container.firstElementChild as HTMLElement
      expect(root.getAttribute("data-autoplay")).toBe("playing")
      expect(screen.getByText("12,408")).toBeTruthy()

      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getByText("12,431")).toBeTruthy()

      fireEvent.pointerEnter(root)
      expect(root.getAttribute("data-autoplay")).toBe("paused")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(screen.getByText("12,431")).toBeTruthy()

      fireEvent.pointerLeave(root)
      fireEvent.pointerDown(root, { pointerId: 3 })
      expect(root.getAttribute("data-autoplay")).toBe("handed-over")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(screen.getByText("12,431")).toBeTruthy()
    } finally {
      restore()
    }
  })

  it("living example stays static under reduced motion", () => {
    vi.useFakeTimers()
    const restore = mockReducedMotion(true)
    try {
      const { container } = render(<Example />)
      const root = container.firstElementChild as HTMLElement
      expect(root.getAttribute("data-autoplay")).toBe("reduced")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(screen.getByText("12,408")).toBeTruthy()
    } finally {
      restore()
    }
  })
})
