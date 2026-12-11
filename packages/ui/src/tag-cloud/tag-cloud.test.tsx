import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TagCloud } from "./tag-cloud"

const tags = [
  { id: "react", label: "react", count: 42 },
  { id: "a11y", label: "a11y", count: 17, href: "/tags/a11y" },
  { id: "motion", label: "motion" },
]

describe("TagCloud", () => {
  it("renders tags with counts", () => {
    render(<TagCloud tags={tags} />)
    expect(screen.getByRole("button", { name: /react, 42 items/ })).toBeTruthy()
    expect(screen.getByText("42")).toBeTruthy()
  })

  it("renders plain tags as buttons and selects on click", () => {
    const onTagSelect = vi.fn()
    render(<TagCloud tags={tags} onTagSelect={onTagSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /motion/ }))
    expect(onTagSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "motion" }))
    expect(screen.getByRole("button", { name: /motion/ }).getAttribute("aria-pressed")).toBe("true")
  })

  it("renders linked tags as anchors with their href", () => {
    render(<TagCloud tags={tags} />)
    const link = screen.getByRole("link", { name: /a11y/ })
    expect(link.getAttribute("href")).toBe("/tags/a11y")
  })

  it("marks the selected link tag current and sizes tags for touch", () => {
    render(<TagCloud tags={tags} defaultSelectedId="a11y" />)
    const link = screen.getByRole("link", { name: /a11y/ })
    expect(link.getAttribute("aria-current")).toBe("true")
    expect(link.className).toContain("min-h-11")
    const button = screen.getByRole("button", { name: /react, 42 items/ })
    expect(button.className).toContain("min-h-11")
    expect(button.className).toContain("active:scale-[0.98]")
  })

  it("renders an empty state with no tags", () => {
    render(<TagCloud tags={[]} />)
    expect(screen.getByText("No tags yet.")).toBeTruthy()
  })
})
