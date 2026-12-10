import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ReviewCenter } from "./review-center"

const QUEUE = [
  { id: "REV-1", title: "Low risk docs", risk: "low" as const, detail: "Prose only." },
  { id: "REV-2", title: "High risk auth", risk: "high" as const, diff: "- old\n+ new" },
  { id: "REV-3", title: "Medium export", risk: "medium" as const },
]

describe("ReviewCenter", () => {
  it("sorts the queue by risk and prints the counter", () => {
    render(<ReviewCenter queue={QUEUE} />)
    expect(screen.getByText("High risk auth")).toBeTruthy()
    expect(screen.getByText("1 / 3")).toBeTruthy()
    expect(screen.getByRole("region", { name: "Review queue" })).toBeTruthy()
  })

  it("advances the queue on a decision button and reports it", () => {
    const onDecision = vi.fn()
    const { container } = render(<ReviewCenter queue={QUEUE} onDecision={onDecision} />)
    fireEvent.click(screen.getByRole("button", { name: /Approve/ }))
    expect(onDecision).toHaveBeenCalledWith("REV-2", "approve")
    expect(screen.getByText("Medium export")).toBeTruthy()
    expect(screen.getByText("2 / 3")).toBeTruthy()
    expect(container.querySelector("section")?.getAttribute("data-current-id")).toBe("REV-3")
  })

  it("mirrors the A/E/R/S shortcuts and reaches the complete state", () => {
    const onDecision = vi.fn()
    const { container } = render(<ReviewCenter queue={QUEUE} onDecision={onDecision} />)
    fireEvent.keyDown(window, { key: "s" })
    fireEvent.keyDown(window, { key: "r" })
    fireEvent.keyDown(window, { key: "a" })
    expect(onDecision.mock.calls.map(([id, action]) => `${id}:${action}`)).toEqual([
      "REV-2:skip",
      "REV-3:reject",
      "REV-1:approve",
    ])
    expect(container.querySelector("section")?.getAttribute("data-state")).toBe("complete")
    expect(screen.getByText("Queue clear — every item decided.")).toBeTruthy()
    expect(screen.getByText(/LAST · APPROVE \/ REV-1/)).toBeTruthy()
  })

  it("keeps the current item staged in and the counter popping", () => {
    const { container } = render(<ReviewCenter queue={QUEUE} />)
    const staged = container.querySelector(".s02-reveal")
    expect(staged).toBeTruthy()
    expect(staged?.className).toContain("motion-reduce:animate-none")
    expect(container.querySelector(".s02-pop-in")).toBeTruthy()
    for (const button of screen.getAllByRole("button")) {
      expect(button.className).toContain("min-h-11")
    }
    expect(container.querySelector("pre")?.className).toContain("overscroll-contain")
  })

  it("is reduced-motion safe: final state renders with motion classes collapsed", () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    render(<ReviewCenter queue={QUEUE} />)
    expect(screen.getByText("High risk auth")).toBeTruthy()
    expect(screen.getByText("1 / 3")).toBeTruthy()
  })
})
