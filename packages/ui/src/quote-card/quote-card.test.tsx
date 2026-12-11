import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { QuoteCard } from "./quote-card"
import { QuoteCardExample } from "./examples/quote-card"

describe("QuoteCard", () => {
  it("renders the quote with attribution and source", () => {
    render(
      <QuoteCard
        quote="Deletion worked first try in staging, which never happens."
        attribution={{ name: "Priya Nair", role: "Platform lead" }}
        source="INTERVIEW · 2026-09-11"
      />,
    )
    expect(screen.getByText(/Deletion worked first try/)).toBeTruthy()
    expect(screen.getByText("Priya Nair")).toBeTruthy()
    expect(screen.getByText("PN")).toBeTruthy()
    expect(screen.getByText("INTERVIEW · 2026-09-11")).toBeTruthy()
  })

  it("expands long quotes and reveals context", () => {
    const long = `${"A measured sentence about deletion latency. ".repeat(6)}`
    render(
      <QuoteCard
        quote={long}
        attribution={{ name: "Priya Nair" }}
        context="Said during the retention review, referring to the staging purge job."
      />,
    )
    expect(screen.queryByText(/Said during the retention review/)).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "READ FULL QUOTE" }))
    expect(screen.getByText(/Said during the retention review/)).toBeTruthy()
    expect(screen.getByRole("button", { name: "SHOW LESS" })).toBeTruthy()
  })

  it("links the expand control to the quote region", () => {
    const long = `${"A measured sentence about deletion latency. ".repeat(6)}`
    render(<QuoteCard quote={long} attribution={{ name: "Priya Nair" }} />)
    const button = screen.getByRole("button", { name: "READ FULL QUOTE" })
    expect(button.getAttribute("aria-expanded")).toBe("false")
    const controls = button.getAttribute("aria-controls")
    expect(controls).toBeTruthy()
    expect(document.getElementById(controls as string)).toBeTruthy()
  })

  it("does not offer expansion for short quotes", () => {
    render(<QuoteCard quote="Short and signposted." attribution={{ name: "Dev Patel" }} />)
    expect(screen.queryByRole("button", { name: /READ FULL QUOTE/ })).toBeNull()
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<QuoteCardExample />)
    const stage = container.querySelector("[data-autoplay]")
    expect(screen.getByText("Priya Nair")).toBeTruthy()
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
