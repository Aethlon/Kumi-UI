import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SuggestionCard } from "./suggestion-card"
import { suggestionCardVariants } from "./suggestion-card.variants"
import Example from "./examples/suggestion-card"

describe("SuggestionCard", () => {
  it("renders title, tone badge, confidence and meta", () => {
    const { container } = render(
      <SuggestionCard
        title="Shorten standup to 15 minutes"
        description="Three of five days ran over."
        tone="opportunity"
        confidence={84}
        meta="Agent · 08:42"
      />,
    )
    expect(container.querySelector('[data-slot="suggestion-card"]')).toBeTruthy()
    expect(screen.getByText("Opportunity")).toBeTruthy()
    expect(screen.getByText(/84% confidence/)).toBeTruthy()
    expect(screen.getByText("Agent · 08:42")).toBeTruthy()
  })

  it("applies, then undoes back to pending", () => {
    const onApply = vi.fn()
    const onUndo = vi.fn()
    const { container } = render(
      <SuggestionCard title="Batch notifications" onApply={onApply} onUndo={onUndo} />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Apply suggestion" }))
    expect(onApply).toHaveBeenCalledTimes(1)
    expect(screen.getByText("Suggestion applied.")).toBeTruthy()
    expect(
      container.querySelector('[data-slot="suggestion-card"]')?.getAttribute("data-state"),
    ).toBe("applied")

    fireEvent.click(screen.getByRole("button", { name: "Undo suggestion decision" }))
    expect(onUndo).toHaveBeenCalledTimes(1)
    expect(screen.getByRole("button", { name: "Apply suggestion" })).toBeTruthy()
  })

  it("dismisses and disables actions when disabled", () => {
    const onDismiss = vi.fn()
    render(
      <SuggestionCard title="Merge duplicate contacts" onDismiss={onDismiss} />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }))
    expect(onDismiss).toHaveBeenCalledTimes(1)
    expect(screen.getByText("Suggestion dismissed.")).toBeTruthy()

    render(<SuggestionCard title="Paused suggestion" disabled />)
    expect(screen.getByRole("button", { name: "Apply suggestion" })).toHaveProperty(
      "disabled",
      true,
    )
  })

  it("exposes token-only variants", () => {
    expect(suggestionCardVariants({})).toContain("rounded-2xl")
    expect(suggestionCardVariants({ variant: "plain" })).toContain("bg-transparent")
  })
})

describe("SuggestionCardExample", () => {
  it("tracks apply and dismiss decisions in the readout", () => {
    render(<Example />)
    fireEvent.click(screen.getAllByRole("button", { name: "Apply suggestion" })[0])
    expect(screen.getByText(/Applied: 1/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Undo suggestion decision" }))
    fireEvent.click(screen.getAllByRole("button", { name: "Dismiss" })[0])
    expect(screen.getByText(/Dismissed: 1/)).toBeTruthy()
  })

  it("keeps 44px action targets and a staged outcome state", () => {
    const { container } = render(<SuggestionCard title="Batch notifications" />)
    const apply = screen.getByRole("button", { name: "Apply suggestion" })
    expect(apply.className).toContain("min-h-11")
    fireEvent.click(apply)
    const outcome = container.querySelector('[role="status"]')
    expect(outcome?.className).toContain("s02-pop-in")
    expect(outcome?.className).toContain("motion-reduce:animate-none")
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
