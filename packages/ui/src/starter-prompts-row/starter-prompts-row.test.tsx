import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { StarterPromptsRow } from "./starter-prompts-row"

const PROMPTS = [
  { id: "plan", title: "Plan a launch", description: "A week-by-week plan.", meta: "PLANNING" },
  { id: "review", title: "Review my draft" },
]

describe("StarterPromptsRow", () => {
  it("renders starter cards and reports selection", () => {
    const onSelect = vi.fn()
    render(<StarterPromptsRow prompts={PROMPTS} onSelect={onSelect} />)

    fireEvent.click(screen.getByRole("button", { name: /plan a launch/i }))
    expect(onSelect).toHaveBeenCalledWith(PROMPTS[0])
    expect(screen.getByRole("button", { name: /plan a launch/i })).toHaveAttribute(
      "aria-pressed",
      "true",
    )
  })

  it("shows the empty label when there are no prompts", () => {
    render(<StarterPromptsRow prompts={[]} emptyLabel="Nothing to start with." />)
    expect(screen.getByText("Nothing to start with.")).toBeTruthy()
    expect(screen.queryByRole("button")).toBeNull()
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<StarterPromptsRow prompts={PROMPTS} />)
    expect(container.querySelector('[data-slot="starter-prompts-row"]')).toBeTruthy()
  })
})
