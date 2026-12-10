import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PromptLibraryRow } from "./prompt-library-row"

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
})
