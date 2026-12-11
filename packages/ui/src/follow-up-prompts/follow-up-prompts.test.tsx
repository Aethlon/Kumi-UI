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
    const { container } = render(<FollowUpPrompts prompts={PROMPTS} maxVisible={2} />)
    const region = () => container.querySelector('[data-slot="follow-up-prompts-overflow"]')
    expect(screen.queryByRole("button", { name: /show sources/i })).toBeNull()
    expect(region()?.getAttribute("data-state")).toBe("closed")
    expect(region()?.className).toContain("[grid-template-rows:0fr]")

    fireEvent.click(screen.getByRole("button", { name: /more/i }))
    expect(screen.getByRole("button", { name: /show sources/i })).toBeTruthy()
    expect(region()?.getAttribute("data-state")).toBe("open")
    expect(region()?.className).toContain("[grid-template-rows:1fr]")
    expect(screen.getByRole("button", { name: /less/i }).getAttribute("aria-expanded")).toBe("true")
  })

  it("chips carry press polish and a focus-visible equivalent", () => {
    render(<FollowUpPrompts prompts={PROMPTS} />)
    const chip = screen.getByRole("button", { name: /summarize this/i })
    expect(chip.className).toContain("active:scale-[0.98]")
    expect(chip.className).toContain("focus-visible:bg-accent")
    expect(chip.className).toContain("min-h-11")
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
