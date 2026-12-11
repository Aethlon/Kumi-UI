import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AbTestCard } from "./ab-test-card"
import { abTestCardVariants } from "./ab-test-card.variants"
import Example from "./examples/ab-test-card"

describe("AbTestCard", () => {
  it("computes rates, marks the leader and explains significance", () => {
    render(<AbTestCard />)
    expect(screen.getByText("4.1%")).toBeTruthy()
    expect(screen.getByText("4.8%")).toBeTruthy()
    expect(screen.getByText("LEADER")).toBeTruthy()
    expect(screen.getByText(/Significant at 95% confidence/)).toBeTruthy()
  })

  it("warns when confidence is below threshold and variants apply", () => {
    render(<AbTestCard confidence={90} />)
    expect(screen.getByText(/Not yet significant at 90%/)).toBeTruthy()
    expect(abTestCardVariants({ variant: "plain" })).toContain("border-transparent")
  })

  it("picking a winner updates the example readout", () => {
    const onPickWinner = vi.fn()
    const { container } = render(<AbTestCard onPickWinner={onPickWinner} />)
    fireEvent.click(screen.getAllByRole("button", { name: "Pick winner" })[1])
    expect(onPickWinner).toHaveBeenCalledWith("b")
    expect(screen.getByRole("button", { name: "Winner" })).toBeTruthy()
    expect(container.querySelector('[data-winner="true"]')?.textContent).toContain("Variant B")
  })

  it("example readout follows the pick", () => {
    render(<Example />)
    fireEvent.click(screen.getAllByRole("button", { name: "Pick winner" })[0])
    expect(screen.getByText("LAST CHANGE / WINNER=A")).toBeTruthy()
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
