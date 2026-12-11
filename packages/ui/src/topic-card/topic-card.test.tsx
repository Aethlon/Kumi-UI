import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import "@testing-library/jest-dom/vitest"

import { TopicCard } from "./topic-card"
import Example from "./examples/topic-card"

describe("TopicCard", () => {
  it("renders topic, mentions and sentiment word with score", () => {
    render(
      <TopicCard
        topic={{
          id: "A013F",
          label: "Matte surfaces",
          mentions: 1284,
          size: 92,
          sentiment: 0.42,
          trend: "up",
        }}
      />,
    )
    expect(screen.getByText("Matte surfaces")).toBeTruthy()
    expect(screen.getByText(/1,284 MENTIONS/)).toBeTruthy()
    expect(screen.getByText(/POSITIVE/)).toBeTruthy()
    expect(screen.getByText(/\+0\.42/)).toBeTruthy()
    expect(screen.getByText("#A013F")).toBeTruthy()
  })

  it("shows negative sentiment as NEGATIVE, not color alone", () => {
    render(
      <TopicCard
        topic={{ id: "B1", label: "Latency", mentions: 12, size: 10, sentiment: -0.5, trend: "down" }}
      />,
    )
    expect(screen.getByText(/NEGATIVE/)).toBeTruthy()
    expect(screen.getByText(/-0\.50/)).toBeTruthy()
  })

  it("selects on click and on Enter when onSelect is set", () => {
    const onSelect = vi.fn()
    render(
      <TopicCard
        topic={{ id: "C1", label: "Motion", mentions: 5, size: 20, sentiment: 0 }}
        onSelect={onSelect}
      />,
    )
    const card = screen.getByRole("button")
    fireEvent.click(card)
    expect(onSelect).toHaveBeenCalledTimes(1)
    fireEvent.keyDown(card, { key: "Enter" })
    expect(onSelect).toHaveBeenCalledTimes(2)
  })

  it("is not a button without onSelect", () => {
    render(<TopicCard topic={{ id: "D1", label: "Quiet", mentions: 1, size: 5 }} />)
    expect(screen.queryByRole("button")).toBeNull()
  })

  it("tweens sentiment state on rerender and exposes data-sentiment", () => {
    const { container, rerender } = render(
      <TopicCard
        topic={{ id: "E1", label: "Pricing", mentions: 10, size: 30, sentiment: 0.5, trend: "up" }}
        selected
        onSelect={() => {}}
      />,
    )
    const card = container.querySelector('[data-slot="topic-card"]')
    expect(card?.getAttribute("data-sentiment")).toBe("positive")
    expect(card?.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText(/POSITIVE/)).toBeTruthy()

    rerender(
      <TopicCard
        topic={{ id: "E1", label: "Pricing", mentions: 10, size: 30, sentiment: -0.5, trend: "down" }}
        selected
        onSelect={() => {}}
      />,
    )
    expect(card?.getAttribute("data-sentiment")).toBe("negative")
    expect(screen.getByText(/NEGATIVE/)).toBeTruthy()
    expect(screen.getByText(/-0\.50/)).toBeTruthy()
  })

  it("renders the interactive example and updates the live readout on select", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="topic-card"]')).toBeTruthy()
    const cards = screen.getAllByRole("button")
    fireEvent.click(cards[1])
    expect(screen.getByText(/SELECTED #B7721/)).toBeTruthy()
  })
})
