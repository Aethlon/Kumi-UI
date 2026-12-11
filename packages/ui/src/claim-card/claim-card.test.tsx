import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ClaimCard } from "./claim-card"

const base = {
  claim: "Backups expire on the same seven-year schedule as live records.",
  verdict: "supported" as const,
  supportCount: 4,
  opposeCount: 1,
  confidence: 81,
  rationale: "Two primary sources agree; one older runbook disagrees.",
  sources: ["Retention schedule v9 §4.2", "Run log 2026-09-11"],
}

describe("ClaimCard", () => {
  it("renders claim, verdict badge and support counts", () => {
    render(<ClaimCard {...base} />)
    expect(screen.getByText(/Backups expire on the same/)).toBeTruthy()
    expect(screen.getByText("SUPPORTED")).toBeTruthy()
    expect(screen.getByText("4 SUPPORTING")).toBeTruthy()
    expect(screen.getByText("1 OPPOSING")).toBeTruthy()
    expect(screen.getByText("81% CONFIDENT")).toBeTruthy()
  })

  it("expands the source list", () => {
    const { container } = render(<ClaimCard {...base} />)
    const toggle = screen.getByRole("button", { name: "SHOW 2 SOURCES" })
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    expect(container.querySelector('[data-expanded="false"]')).toBeTruthy()
    fireEvent.click(toggle)
    expect(screen.getByText("Retention schedule v9 §4.2")).toBeTruthy()
    expect(screen.getByRole("button", { name: "HIDE SOURCES" }).getAttribute("aria-expanded")).toBe("true")
    expect(container.querySelector('[data-expanded="true"]')).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "HIDE SOURCES" }))
    expect(screen.getByRole("button", { name: "SHOW 2 SOURCES" }).getAttribute("aria-expanded")).toBe("false")
    expect(container.querySelector('[data-expanded="false"]')).toBeTruthy()
  })

  it("labels a contested claim distinctly", () => {
    const { container } = render(<ClaimCard {...base} verdict="contested" />)
    expect(screen.getByText("CONTESTED")).toBeTruthy()
    expect(container.querySelector('[data-verdict="contested"]')).toBeTruthy()
  })

  it("omits confidence when not provided", () => {
    const { confidence: _confidence, ...rest } = base
    render(<ClaimCard {...rest} />)
    expect(screen.queryByText(/CONFIDENT/)).toBeNull()
  })
})
