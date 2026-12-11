import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TemplateGallery } from "./template-gallery"
import type { TemplateGalleryTemplate } from "./template-gallery.types"

const TEMPLATES: TemplateGalleryTemplate[] = [
  { id: "launch-poster", title: "Launch poster", category: "Poster", meta: "1200 × 1800" },
  { id: "pitch-deck", title: "Pitch deck outline", category: "Slides", meta: "12 slides" },
  { id: "research-brief", title: "Research brief", category: "Document" },
]

describe("TemplateGallery", () => {
  it("renders template cards with category badges and a full count", () => {
    render(<TemplateGallery templates={TEMPLATES} />)

    expect(screen.getByText("Launch poster")).toBeTruthy()
    expect(screen.getByText("Pitch deck outline")).toBeTruthy()
    expect(screen.getByText("Research brief")).toBeTruthy()
    expect(screen.getByText("3 / 3")).toBeTruthy()
    expect(document.querySelector('[data-slot="template-gallery"]')).toBeTruthy()
  })

  it("filters cards by title as the search text changes", () => {
    render(<TemplateGallery templates={TEMPLATES} />)

    fireEvent.change(screen.getByLabelText("Search templates"), { target: { value: "pitch" } })

    expect(screen.getByText("Pitch deck outline")).toBeTruthy()
    expect(screen.queryByText("Launch poster")).toBeNull()
    expect(screen.queryByText("Research brief")).toBeNull()
    expect(screen.getByText("1 / 3")).toBeTruthy()
  })

  it("filters cards by category chip and marks the active chip pressed", () => {
    render(<TemplateGallery templates={TEMPLATES} />)

    fireEvent.click(screen.getByRole("button", { name: "Slides" }))

    expect(screen.getByText("Pitch deck outline")).toBeTruthy()
    expect(screen.queryByText("Launch poster")).toBeNull()
    expect(screen.getByRole("button", { name: "Slides" }).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByRole("button", { name: "All" }).getAttribute("aria-pressed")).toBe("false")
  })

  it("combines search and category filters", () => {
    render(<TemplateGallery templates={TEMPLATES} />)

    fireEvent.click(screen.getByRole("button", { name: "Poster" }))
    fireEvent.change(screen.getByLabelText("Search templates"), { target: { value: "pitch" } })

    expect(screen.getByText("No templates match")).toBeTruthy()
    expect(screen.queryByText("Pitch deck outline")).toBeNull()
  })

  it("shows the empty state with no-match copy and clears filters back to all", () => {
    render(<TemplateGallery templates={TEMPLATES} />)

    fireEvent.change(screen.getByLabelText("Search templates"), { target: { value: "zzzz" } })

    expect(screen.getByText("No templates match")).toBeTruthy()
    expect(screen.getByText("Try a different search term or category.")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Clear filters" }))

    expect(screen.queryByText("No templates match")).toBeNull()
    expect(screen.getByText("Launch poster")).toBeTruthy()
    expect(screen.getByText("3 / 3")).toBeTruthy()
  })

  it("highlights the selected card and reports the selection", () => {
    const onTemplateSelect = vi.fn()
    const onSelectedIdChange = vi.fn()
    render(
      <TemplateGallery
        templates={TEMPLATES}
        onTemplateSelect={onTemplateSelect}
        onSelectedIdChange={onSelectedIdChange}
      />,
    )

    const card = screen.getByRole("button", { name: /Pitch deck outline/ })
    fireEvent.click(card)

    expect(card.getAttribute("aria-pressed")).toBe("true")
    expect(card.getAttribute("data-selected")).toBe("true")
    expect(onSelectedIdChange).toHaveBeenCalledWith("pitch-deck")
    expect(onTemplateSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "pitch-deck" }))
  })

  it("staggers the filtered grid in on mount", () => {
    render(<TemplateGallery templates={TEMPLATES} />)
    const grid = document.querySelector('[data-slot="template-gallery-grid"]')
    expect(grid?.className).toContain("s02-list-in")
  })

  it("keeps every card keyboard reachable as a native button", () => {
    render(<TemplateGallery templates={TEMPLATES} defaultSelectedId="launch-poster" />)

    const card = screen.getByRole("button", { name: /Launch poster/ })
    expect(card.tagName).toBe("BUTTON")
    expect(card.getAttribute("aria-pressed")).toBe("true")
  })
})
