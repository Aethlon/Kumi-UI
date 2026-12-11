import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { FindingCard } from "./finding-card"
import { findingCardVariants } from "./finding-card.variants"
import Example from "./examples/finding-card"

afterEach(cleanup)

describe("FindingCard", () => {
  it("renders severity, evidence link and meta", () => {
    const { container } = render(
      <FindingCard
        title="Retries rose"
        description="One region affected."
        severity="critical"
        time="08:42"
        source="RUN #A013F"
        evidenceHref="#evidence"
      />,
    )
    expect(screen.getByText("Retries rose")).toBeTruthy()
    expect(screen.getByText("Critical")).toBeTruthy()
    const link = screen.getByRole("link", { name: /view evidence/i })
    expect(link.getAttribute("href")).toBe("#evidence")
    expect(screen.getByText("RUN #A013F · 08:42")).toBeTruthy()
    const card = container.querySelector('[data-slot="finding-card"]')
    expect(card?.getAttribute("data-severity")).toBe("critical")
  })

  it("renders an evidence button when only a handler is given", () => {
    const onEvidenceClick = vi.fn()
    render(<FindingCard title="Retries rose" onEvidenceClick={onEvidenceClick} />)
    fireEvent.click(screen.getByRole("button", { name: /view evidence/i }))
    expect(onEvidenceClick).toHaveBeenCalledTimes(1)
  })

  it("calls onAcknowledge", () => {
    const onAcknowledge = vi.fn()
    render(<FindingCard title="Retries rose" onAcknowledge={onAcknowledge} />)
    fireEvent.click(screen.getByRole("button", { name: "Acknowledge" }))
    expect(onAcknowledge).toHaveBeenCalledTimes(1)
  })

  it("example acknowledges a finding and hands over the autoplay", () => {
    const { container } = render(<Example />)
    expect(screen.getByText("Warning")).toBeTruthy()
    const shell = container.querySelector("[data-autoplay]")
    expect(shell?.getAttribute("data-autoplay")).toBe("static")
    const button = screen.getByRole("button", { name: "Acknowledge" })
    fireEvent.pointerDown(button)
    fireEvent.click(button)
    expect(screen.getByRole("button", { name: "Acknowledged" })).toBeTruthy()
    expect(shell?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("findingCardVariants exposes density treatments", () => {
    expect(findingCardVariants({ density: "compact" })).toContain("p-3")
    expect(findingCardVariants({ variant: "accent" })).toContain("border-brand/40")
  })
})
