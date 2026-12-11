import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { SecretInput } from "./secret-input"
import { secretInputControlVariants } from "./secret-input.variants"
import Example from "./examples/secret-input"

afterEach(cleanup)

describe("SecretInput", () => {
  it("starts masked and toggles visibility with aria-pressed", () => {
    render(<SecretInput label="Passphrase" />)
    const input = screen.getByLabelText("Passphrase") as HTMLInputElement
    expect(input.type).toBe("password")
    const toggle = screen.getByRole("button", { name: "Show secret" })
    expect(toggle.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(toggle)
    expect(input.type).toBe("text")
    expect(screen.getByRole("button", { name: "Hide secret" }).getAttribute("aria-pressed")).toBe("true")
  })

  it("reports strength as the value grows, via the Progress meter", () => {
    const onStrengthChange = vi.fn()
    render(<SecretInput label="Passphrase" onStrengthChange={onStrengthChange} />)
    const input = screen.getByLabelText("Passphrase")
    fireEvent.change(input, { target: { value: "Abcdef1!" } })
    expect(onStrengthChange).toHaveBeenCalledWith(4, "Strong")
    expect(screen.getByText("Strength · Strong")).toBeTruthy()
    expect(document.querySelector('[data-slot="progress"]')).toBeTruthy()
  })

  it("can hide the strength meter", () => {
    render(<SecretInput label="Token" showStrength={false} defaultValue="abc" />)
    expect(screen.queryByText(/Strength/)).toBeNull()
    expect((screen.getByLabelText("Token") as HTMLInputElement).value).toBe("abc")
  })

  it("size variants expose compact heights", () => {
    expect(secretInputControlVariants({ size: "sm" })).toContain("min-h-9")
  })

  it("exposes strength/visible state and a 44px toggle with press feedback", () => {
    const { container } = render(<SecretInput label="Passphrase" />)
    const root = container.querySelector('[data-slot="secret-input"]') as HTMLElement
    expect(root.getAttribute("data-strength")).toBe("0")
    expect(root.getAttribute("data-visible")).toBeNull()
    const toggle = screen.getByRole("button", { name: "Show secret" })
    expect(toggle.className).toContain("min-h-11")
    expect(toggle.className).toContain("active:scale-[0.98]")
    fireEvent.change(screen.getByLabelText("Passphrase"), { target: { value: "Abcdef1!" } })
    expect(root.getAttribute("data-strength")).toBe("4")
    fireEvent.click(toggle)
    expect(root.getAttribute("data-visible")).toBe("true")
  })

  it("reveals the error message container when an error is present", () => {
    const { container } = render(<SecretInput label="Passphrase" error="Too short." />)
    const message = container.querySelector('[data-slot="secret-input-message"]') as HTMLElement
    expect(message.getAttribute("data-open")).toBe("true")
    expect(screen.getByRole("alert").textContent).toContain("Too short.")
  })

  it("renders the living example with an autoplay state", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-autoplay]")).toBeTruthy()
  })
})
