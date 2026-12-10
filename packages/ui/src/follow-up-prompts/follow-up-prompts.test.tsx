import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { FollowUpPrompts } from "./follow-up-prompts"

const PROMPTS = [
  { id: "a", label: "Summarize this" },
  { id: "b", label: "Draft a reply" },
  { id: "c", label: "Show sources" },
]

describe("FollowUpPrompts", () => {
  it("renders a chip per prompt and reports selection", () => {
    const onSelect = vi.fn()
    render(<FollowUpPrompts prompts={PROMPTS} onSelect={onSelect} />)

    fireEvent.click(screen.getByRole("button", { name: /draft a reply/i }))
    expect(onSelect).toHaveBeenCalledWith(PROMPTS[1])
    expect(screen.getByRole("button", { name: /draft a reply/i })).toHaveAttribute(
      "aria-pressed",
      "true",
    )
  })

  it("collapses overflow behind a more toggle", () => {
    render(<FollowUpPrompts prompts={PROMPTS} maxVisible={2} />)
    expect(screen.queryByRole("button", { name: /show sources/i })).toBeNull()

    fireEvent.click(screen.getByRole("button", { name: /more/i }))
    expect(screen.getByRole("button", { name: /show sources/i })).toBeTruthy()
  })

  it("renders nothing when there are no prompts", () => {
    const { container } = render(<FollowUpPrompts prompts={[]} />)
    expect(container.querySelector('[data-slot="follow-up-prompts"]')).toBeNull()
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<FollowUpPrompts prompts={PROMPTS} />)
    expect(container.querySelector('[data-slot="follow-up-prompts"]')).toBeTruthy()
  })
})
