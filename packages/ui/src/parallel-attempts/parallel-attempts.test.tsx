import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ParallelAttempts } from "./parallel-attempts"
import Example from "./examples/parallel-attempts"

const ATTEMPTS = [
  { id: "a1", model: "claude-4.5-sonnet", progress: 100, score: 0.94, latency: "1.8s", cost: "$0.04", winner: true },
  { id: "a2", model: "gpt-5-codex", progress: 100, score: 0.89, latency: "1.4s", cost: "$0.05" },
  { id: "a3", model: "gemini-2.5-pro", progress: 84, latency: "2.1s", cost: "$0.02" },
]

describe("ParallelAttempts", () => {
  it("renders candidates with the winner marked BEST", () => {
    const { container } = render(<ParallelAttempts attempts={ATTEMPTS} />)
    expect(container.querySelector('[data-slot="parallel-attempts"]')).toBeTruthy()
    expect(screen.getByText("BEST")).toBeTruthy()
    expect(screen.getByText(/2\/3 scored/)).toBeTruthy()
  })

  it("picks a new winner on click and reports it", () => {
    const onSelectWinner = vi.fn()
    render(<ParallelAttempts attempts={ATTEMPTS} onSelectWinner={onSelectWinner} />)
    fireEvent.click(screen.getByRole("button", { name: /gpt-5-codex/ }))
    expect(onSelectWinner).toHaveBeenCalledWith("a2")
    const picked = screen.getByRole("button", { name: /gpt-5-codex/ })
    expect(picked.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText("BEST")).toBeTruthy()
  })

  it("offers a Race control", () => {
    render(<ParallelAttempts attempts={ATTEMPTS} />)
    expect(screen.getByRole("button", { name: /Race/ })).toBeTruthy()
  })

  it("example readout follows the pick", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /gpt-5-codex/ }))
    expect(screen.getByText(/PICKED \/ A2/i)).toBeTruthy()
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
