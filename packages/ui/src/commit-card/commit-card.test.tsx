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
})
