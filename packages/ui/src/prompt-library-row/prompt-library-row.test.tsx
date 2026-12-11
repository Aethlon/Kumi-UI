import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PromptLibraryRow } from "./prompt-library-row"
import Example from "./examples/prompt-library-row"

const ITEMS = [
  { id: "a", label: "Write a standup update", category: "WORK" },
  { id: "b", label: "Explain like I'm five", category: "LEARNING" },
]

describe("PromptLibraryRow", () => {
  it("renders library cards and reports selection", () => {
    const onSelect = vi.fn()
    render(<PromptLibraryRow items={ITEMS} onSelect={onSelect} />)

    fireEvent.click(screen.getByRole("button", { name: /explain like/i }))
    expect(onSelect).toHaveBeenCalledWith(ITEMS[1])
    expect(screen.getByRole("button", { name: /explain like/i })).toHaveAttribute(
      "aria-pressed",
      "true",
    )
  })

  it("shows an empty state when the library is empty", () => {
    render(<PromptLibraryRow items={[]} />)
    expect(screen.getByText("The prompt library is empty.")).toBeTruthy()
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<PromptLibraryRow items={ITEMS} />)
    expect(container.querySelector('[data-slot="prompt-library-row"]')).toBeTruthy()
  })

  it("marks the active card with a brand edge, dot and data-active", () => {
    const { container } = render(<PromptLibraryRow items={ITEMS} />)
    const card = screen.getByRole("button", { name: /explain like/i })
    expect(card.className).toContain("active:scale-[0.98]")
    fireEvent.click(card)
    expect(card.getAttribute("data-active")).toBe("true")
    expect(card.className).toContain("border-brand/50")
    expect(container.querySelector('[data-slot="prompt-library-item"][data-active="true"]')).toBe(card)
    expect(card.textContent).toContain("selected")
  })

  it("strip scrolls inside its own container without chaining to the page", () => {
    const { container } = render(<PromptLibraryRow items={ITEMS} />)
    expect(container.querySelector('[data-slot="prompt-library-strip"]')?.className).toContain(
      "overscroll-x-contain",
    )
  })
})

describe("PromptLibraryRowExample", () => {
  it("selects a card from the example itself", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /refactor this code/i }))
    expect(screen.getByText(/Selected: Refactor this code/)).toBeTruthy()
  })

  it("autoplay is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]") as Element
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
