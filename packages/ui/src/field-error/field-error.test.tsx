import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { FieldError } from "./field-error"

describe("FieldError", () => {
  it("renders the message as an alert with a decorative icon", () => {
    render(<FieldError id="fe-email-error">Email is required.</FieldError>)
    const alert = screen.getByRole("alert")
    expect(alert.textContent).toContain("Email is required.")
    expect(alert.id).toBe("fe-email-error")
    expect(alert.getAttribute("data-slot")).toBe("field-error")
  })

  it("enters with a pop tween and a rose indicator beside the printed message", () => {
    const { container } = render(<FieldError id="fe-x">Bad value.</FieldError>)
    const slot = container.querySelector('[data-slot="field-error"]')
    expect(slot?.className).toContain("s02-pop-in")
    expect(slot?.getAttribute("data-state")).toBe("error")
    expect(slot?.querySelector("svg")?.getAttribute("class") ?? "").toContain("text-rx-rose")
  })

  it("renders nothing when empty", () => {
    const { container } = render(<FieldError>{null}</FieldError>)
    expect(screen.queryByRole("alert")).toBeNull()
    expect(container.querySelector('[data-slot="field-error"]')).toBeNull()
  })

  it("allows overriding the role", () => {
    render(<FieldError role="status">Heads up</FieldError>)
    expect(screen.getByRole("status").textContent).toContain("Heads up")
  })
})
