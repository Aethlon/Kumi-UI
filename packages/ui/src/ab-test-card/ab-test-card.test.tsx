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
    render(<AbTestCard onPickWinner={onPickWinner} />)
    fireEvent.click(screen.getAllByRole("button", { name: "Pick winner" })[1])
    expect(onPickWinner).toHaveBeenCalledWith("b")
    expect(screen.getByRole("button", { name: "Winner" })).toBeTruthy()
  })

  it("example readout follows the pick", () => {
    render(<Example />)
    fireEvent.click(screen.getAllByRole("button", { name: "Pick winner" })[0])
    expect(screen.getByText("LAST CHANGE / WINNER=A")).toBeTruthy()
  })
})
