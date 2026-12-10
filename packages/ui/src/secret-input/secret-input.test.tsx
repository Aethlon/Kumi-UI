import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { SecretInput } from "./secret-input"
import { secretInputControlVariants } from "./secret-input.variants"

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
})
