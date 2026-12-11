import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { DecisionCardPro } from "./decision-card-pro"

const base = {
  title: "Where should retention purges run?",
  chosen: "Run purges in-region on the existing scheduler.",
  rationale: "Keeps data residency simple and reuses the legal-hold flag already in the job.",
  alternatives: [
    { id: "a1", label: "Dedicated purge service", tradeoff: "Cleaner isolation, but a new service to operate.", chosen: false },
    { id: "a2", label: "Existing scheduler", tradeoff: "Less isolation, fastest to ship safely.", chosen: true },
  ],
  consequences: ["Purge job owners add hold checks to their runbooks"],
  owner: { name: "Mara Jensen", role: "Data steward" },
  decidedAt: "2026-09-14",
  status: "implemented" as const,
}

describe("DecisionCardPro", () => {
  it("renders the decision record with chosen option and rationale", () => {
    render(<DecisionCardPro {...base} />)
    expect(screen.getByText("Run purges in-region on the existing scheduler.")).toBeTruthy()
    expect(screen.getByText(/Keeps data residency simple/)).toBeTruthy()
    expect(screen.getByText("IMPLEMENTED")).toBeTruthy()
  })

  it("expands alternatives considered with tradeoffs", () => {
    const { container } = render(<DecisionCardPro {...base} />)
    const toggle = screen.getByRole("button", { name: /ALTERNATIVES CONSIDERED/ })
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    expect(
      container.querySelector('[data-slot="decision-card-pro-alternatives"]')?.getAttribute("data-state"),
    ).toBe("closed")
    fireEvent.click(toggle)
    expect(toggle.getAttribute("aria-expanded")).toBe("true")
    expect(
      container.querySelector('[data-slot="decision-card-pro-alternatives"]')?.getAttribute("data-state"),
    ).toBe("open")
    expect(screen.getByText("Dedicated purge service")).toBeTruthy()
    expect(screen.getByText("Existing scheduler")).toBeTruthy()
    expect(screen.getByText(/fastest to ship safely/)).toBeTruthy()
  })

  it("starts with alternatives open when requested", () => {
    render(<DecisionCardPro {...base} defaultAlternativesOpen />)
    expect(screen.getByText("Dedicated purge service")).toBeTruthy()
  })

  it("shows consequences and owner", () => {
    render(<DecisionCardPro {...base} />)
    expect(screen.getByText(/Purge job owners add hold checks/)).toBeTruthy()
    expect(screen.getByText("Mara Jensen")).toBeTruthy()
  })
})
