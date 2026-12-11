import { render, screen, fireEvent } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PromptGallery } from "./prompt-gallery"
import Example from "./examples/prompt-gallery"

const items = [
  { id: "a", prompt: "alpha prompt", category: "Photo", uses: 10 },
  { id: "b", prompt: "beta prompt", category: "Anime", uses: 20 },
]

describe("PromptGallery", () => {
  it("renders items and filters by chip", () => {
    render(<PromptGallery items={items} />)
    expect(screen.getByText("alpha prompt")).toBeTruthy()
    fireEvent.click(screen.getByRole("tab", { name: "Anime" }))
    expect(screen.queryByText("alpha prompt")).toBeNull()
    expect(screen.getByText("beta prompt")).toBeTruthy()
  })

  it("fires onUse and onCopy", () => {
    const onUse = vi.fn()
    const onCopy = vi.fn()
    render(<PromptGallery items={items} onUse={onUse} onCopy={onCopy} />)
    fireEvent.click(screen.getByRole("button", { name: /use prompt: alpha/i }))
    expect(onUse).toHaveBeenCalledWith(expect.objectContaining({ id: "a" }))
    fireEvent.click(screen.getByRole("button", { name: /copy prompt: alpha/i }))
    expect(onCopy).toHaveBeenCalledWith(expect.objectContaining({ id: "a" }))
    expect(screen.getByRole("button", { name: "Copied" })).toBeTruthy()
  })

  it("marks the active chip, staggers the grid, and keeps chips 44px tall", () => {
    const { container } = render(<PromptGallery items={items} />)

    const anime = screen.getByRole("tab", { name: "Anime" })
    expect(anime.className).toContain("min-h-11")
    expect(container.querySelector('[data-slot="prompt-gallery"] .s02-list-in')).toBeTruthy()

    fireEvent.click(anime)
    expect(anime.getAttribute("aria-selected")).toBe("true")
    expect(screen.getByRole("tab", { name: "Photo" }).getAttribute("aria-selected")).toBe("false")
  })

  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="prompt-gallery"]')).toBeTruthy()
  })
})
