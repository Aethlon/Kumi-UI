import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CommitCard } from "./commit-card"

describe("CommitCard", () => {
  it("renders sha, message, author, date and counts", () => {
    const { container } = render(
      <CommitCard sha="a013f9c" message="feat(diff): add viewer" author="Jenit Patel" date="2h ago" additions={148} deletions={22} verified />,
    )
    expect(screen.getByText("feat(diff): add viewer")).toBeTruthy()
    expect(screen.getByText("a013f9c")).toBeTruthy()
    expect(screen.getByText("Jenit Patel")).toBeTruthy()
    expect(screen.getByText(/\+148 −22/)).toBeTruthy()
    expect(screen.getByText("verified")).toBeTruthy()
    expect(container.querySelector('[data-slot="commit-card"]')).toBeTruthy()
  })

  it("calls onSelect with the sha when clicked", () => {
    const onSelect = vi.fn()
    render(<CommitCard sha="a013f9c" message="feat: x" onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /feat: x/ }))
    expect(onSelect).toHaveBeenCalledWith("a013f9c")
  })

  it("gives the interactive card eased press feedback and a focus ring", () => {
    const { container } = render(<CommitCard sha="a013f9c" message="feat: x" onSelect={() => {}} />)
    const card = container.querySelector('[data-slot="commit-card"]') as HTMLElement
    expect(card.tagName).toBe("BUTTON")
    expect(card.dataset.interactive).toBe("true")
    expect(card.className).toContain("min-h-11")
    expect(card.className).toContain("active:scale-[0.99]")
    expect(card.className).toContain("focus-visible:ring-3")
    expect(card.className).toContain("motion-reduce:transition-none")
  })

  it("renders a static card without hover-only affordances when not interactive", () => {
    const { container } = render(<CommitCard sha="a013f9c" message="feat: x" />)
    const card = container.querySelector('[data-slot="commit-card"]') as HTMLElement
    expect(card.tagName).toBe("DIV")
    expect(card.dataset.interactive).toBe("false")
    expect(card.className).not.toContain("hover:bg-accent")
  })

  it("pops the verified seal in", () => {
    const { container } = render(<CommitCard sha="a013f9c" message="feat: x" verified />)
    expect(container.querySelector(".s02-check-pop")).toBeTruthy()
  })
})
