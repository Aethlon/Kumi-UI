import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AuditCardPro } from "./audit-card-pro"
import Example from "./examples/audit-card-pro"

const base = {
  actor: { name: "Mara Jensen", role: "Data steward", initials: "MJ" },
  action: "exported dataset",
  target: "customer_export_2026.csv",
  timestamp: "2026-09-14 · 08:42 UTC",
  hash: "sha256 · 9f2c…a41b",
  location: "eu-west-1",
}

describe("AuditCardPro", () => {
  it("renders actor, action and dot-matrix hash", () => {
    render(<AuditCardPro {...base} />)
    expect(screen.getByText("Mara Jensen")).toBeTruthy()
    expect(screen.getByText(/customer_export_2026\.csv/)).toBeTruthy()
    expect(screen.getByText("sha256 · 9f2c…a41b")).toBeTruthy()
    expect(screen.getByText("MJ")).toBeTruthy()
  })

  it("toggles verification and reports the change", () => {
    const onVerifyChange = vi.fn()
    render(<AuditCardPro {...base} onVerifyChange={onVerifyChange} />)
    fireEvent.click(screen.getByRole("button", { name: /Verify hash/ }))
    expect(screen.getByText("CHAIN INTACT")).toBeTruthy()
    expect(onVerifyChange).toHaveBeenCalledWith(true)
    fireEvent.click(screen.getByRole("button", { name: /Verified/ }))
    expect(onVerifyChange).toHaveBeenCalledWith(false)
  })

  it("disables verification for flagged entries", () => {
    render(<AuditCardPro {...base} status="flagged" />)
    expect(screen.queryByRole("button", { name: /Verify hash/ })).toBeNull()
    expect(screen.getByText(/Flagged for review/)).toBeTruthy()
  })

  it("sizes the verify control for touch and pops the verified check", () => {
    const { container } = render(<AuditCardPro {...base} />)
    const button = screen.getByRole("button", { name: /Verify hash/ })
    expect(button.className).toContain("min-h-11")
    expect(button.className).toContain("active:scale-[0.98]")
    fireEvent.click(button)
    expect(container.querySelector(".s02-check-pop")).toBeTruthy()
    expect(screen.getByText("CHAIN INTACT").className).toContain("s02-overlay-in")
  })

  it("starts verified when status is verified", () => {
    const { container } = render(<AuditCardPro {...base} status="verified" />)
    expect(container.querySelector('[data-status="verified"]')).toBeTruthy()
  })
})

describe("AuditCardProExample", () => {
  it("hands over the loop when a hash is verified", () => {
    const { container } = render(<Example />)
    expect(screen.getByText("UNVERIFIED ENTRY")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Verify hash/ }))
    expect(screen.getByText("CHAIN INTACT")).toBeTruthy()
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "handed-over",
    )
  })
})
