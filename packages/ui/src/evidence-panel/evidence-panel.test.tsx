import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { EvidencePanel } from "./evidence-panel"
import Example from "./examples/evidence-panel"

const ITEMS = [
  { id: "e1", title: "Docs state the rule", detail: "Repeated in two guides.", confidence: 94, stance: "supports" as const },
  { id: "e2", title: "Legacy card disagrees", confidence: 40, stance: "contradicts" as const },
]

describe("EvidencePanel", () => {
  it("prints confidence percents and stance counts", () => {
    render(<EvidencePanel items={ITEMS} />)
    expect(screen.getByText("94%")).toBeTruthy()
    expect(screen.getByText(/2 \/ 2 ITEMS/)).toBeTruthy()
    expect(screen.getByRole("button", { name: /supports/ })).toBeTruthy()
  })

  it("stance filter narrows the cards and selection expands detail", () => {
    const onSelect = vi.fn()
    render(<EvidencePanel items={ITEMS} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /contradicts/ }))
    expect(screen.queryByText("Docs state the rule")).toBeNull()
    expect(screen.getByText(/1 \/ 2 ITEMS/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Evidence: Legacy card/ }))
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "e2" }))
  })

  it("example expands a supports card", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Evidence: Token docs/ }))
    expect(screen.getByText(/LAST SELECTED \/ E1/)).toBeTruthy()
    expect(screen.getByText(/repeats the rule/)).toBeTruthy()
  })

  it("animates the detail reveal open and closed", () => {
    const { container } = render(<EvidencePanel items={ITEMS} />)
    const card = () => container.querySelector('[data-open]') as HTMLElement
    expect(card().getAttribute("data-open")).toBe("false")
    expect(card().querySelector("[inert]")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: /Evidence: Docs state/ }))
    expect(card().getAttribute("data-open")).toBe("true")
    expect(card().className).toContain("ring-brand/50")
    expect(card().querySelector('[class*="grid-rows-[1fr]"]')).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: /Evidence: Docs state/ }))
    expect(card().getAttribute("data-open")).toBe("false")
  })

  it("staggers the filtered list and presses the stance chips", () => {
    const { container } = render(<EvidencePanel items={ITEMS} />)
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    const chip = screen.getByRole("button", { name: /supports/ })
    expect(chip.className).toContain("active:scale-[0.98]")
    expect(chip.querySelector(".bg-rx-emerald")).toBeTruthy()
    fireEvent.click(chip)
    expect(chip.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText(/1 \/ 2 ITEMS/)).toBeTruthy()
    expect(container.querySelector("p.s02-check-pop")).toBeTruthy()
  })
})
