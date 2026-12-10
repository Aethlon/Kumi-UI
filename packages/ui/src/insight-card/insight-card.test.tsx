import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { InsightCard } from "./insight-card"
import { insightCardVariants } from "./insight-card.variants"

afterEach(cleanup)

describe("InsightCard", () => {
  it("renders title, description, confidence and meta", () => {
    const { container } = render(
      <InsightCard
        title="Retries rose"
        description="Retry volume climbed."
        confidence={87}
        time="08:42"
        source="RUN #A013F"
      />,
    )
    expect(screen.getByText("Retries rose")).toBeTruthy()
    expect(screen.getByText("Retry volume climbed.")).toBeTruthy()
    expect(screen.getByText("HIGH 87%")).toBeTruthy()
    expect(screen.getByText("RUN #A013F · 08:42")).toBeTruthy()
    const card = container.querySelector('[data-slot="insight-card"]')
    expect(card?.getAttribute("data-confidence-level")).toBe("high")
  })

  it("clamps confidence and derives the band", () => {
    render(<InsightCard title="Odd input" confidence={140} />)
    expect(screen.getByText("HIGH 100%")).toBeTruthy()
  })

  it("calls onAcknowledge and reflects acknowledged state", () => {
    const onAcknowledge = vi.fn()
    render(<InsightCard title="Retries rose" acknowledged onAcknowledge={onAcknowledge} />)
    const button = screen.getByRole("button", { name: /acknowledged/i })
    expect(button.getAttribute("aria-pressed")).toBe("true")
    fireEvent.click(button)
    expect(onAcknowledge).toHaveBeenCalledTimes(1)
  })

  it("insightCardVariants exposes the documented variants", () => {
    expect(insightCardVariants({ variant: "accent" })).toContain("border-brand/40")
    expect(insightCardVariants({ density: "compact" })).toContain("p-3")
    expect(insightCardVariants()).toContain("rounded-2xl")
  })
})
