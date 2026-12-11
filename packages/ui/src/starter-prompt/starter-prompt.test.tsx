import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { StarterPrompt } from "./starter-prompt"
import Example from "./examples/starter-prompt"

describe("StarterPrompt", () => {
  it("calls onClick and exposes pressed-friendly hover/focus states", () => {
    const onClick = vi.fn()
    render(<StarterPrompt title="Refactor settings" onClick={onClick} />)
    const button = screen.getByRole("button", { name: /refactor settings/i })
    expect(button.className).toContain("focus-visible:ring-3")
    expect(button.className).toContain("active:scale-[0.985]")
    expect(button.className).toContain("min-h-11")
    fireEvent.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("disables the card explicitly when disabled", () => {
    render(<StarterPrompt title="Draft a brief" disabled />)
    const button = screen.getByRole("button", { name: /draft a brief/i })
    expect(button).toHaveProperty("disabled", true)
    expect(button).toHaveAttribute("data-disabled", "true")
    expect(button.className).toContain("disabled:opacity-50")
  })

  it("forwards an accessible name when one is given", () => {
    render(<StarterPrompt title="Summarize runs" aria-label="Summarize runs, suggested" />)
    expect(screen.getByRole("button", { name: "Summarize runs, suggested" })).toBeTruthy()
  })

  it("example shows the suggested prompt as a printed word, not colour alone", () => {
    const { container } = render(<Example />)
    expect(screen.getByText(/Suggested: Refactor settings/)).toBeTruthy()
    expect(container.querySelector("[data-autoplay]")).toBeTruthy()
    expect(
      screen.getByRole("button", { name: /Refactor settings, suggested/i }),
    ).toBeTruthy()
  })

  it("example autoplay stays static under reduced motion (jsdom default)", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "static",
    )
  })

  it("example autoplay pauses on hover and hands over on interaction", () => {
    const original = window.matchMedia
    window.matchMedia = ((query: string) => ({
      ...original(query),
      matches: false,
    })) as typeof window.matchMedia
    try {
      const { container } = render(<Example />)
      const stage = container.querySelector("[data-autoplay]")
      expect(stage?.getAttribute("data-autoplay")).toBe("on")
      fireEvent.mouseEnter(stage as Element)
      expect(stage?.getAttribute("data-autoplay")).toBe("paused")
      fireEvent.mouseLeave(stage as Element)
      fireEvent.pointerDown(stage as Element)
      expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
    } finally {
      window.matchMedia = original
    }
  })

  it("example choosing a card hands over and prints the choice", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /chart throughput/i }))
    expect(screen.getByText(/Chosen: Chart throughput/)).toBeTruthy()
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "handed-over",
    )
  })
})
