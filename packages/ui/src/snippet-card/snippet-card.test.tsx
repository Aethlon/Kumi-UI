import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SnippetCard } from "./snippet-card"

const LONG_CODE = Array.from({ length: 8 }, (_, index) => `export const v${index} = ${index}`).join("\n")

describe("SnippetCard", () => {
  it("renders title, language badge, tags and numbered code", () => {
    const { container } = render(
      <SnippetCard title="Ease token" description="Snappy easing" code="export const ease = 1" language="ts" tags={["motion"]} />,
    )
    expect(container.querySelector('[data-slot="snippet-card"]')).toBeTruthy()
    expect(screen.getByText("Ease token")).toBeTruthy()
    expect(screen.getByText("ts")).toBeTruthy()
    expect(screen.getByText("motion")).toBeTruthy()
    expect(screen.getByText("export const ease = 1")).toBeTruthy()
  })

  it("flips copy to Copied and reports the code", async () => {
    const onCopy = vi.fn()
    render(<SnippetCard title="Ease token" code="export const ease = 1" onCopy={onCopy} />)
    fireEvent.click(screen.getByRole("button", { name: "Copy snippet" }))
    expect(await screen.findByRole("button", { name: "Copied" })).toBeTruthy()
    expect(onCopy).toHaveBeenCalledWith("export const ease = 1")
  })

  it("toggles the bookmark with aria-pressed", () => {
    render(<SnippetCard title="Ease token" code="x = 1" />)
    const bookmark = screen.getByRole("button", { name: "Bookmark Ease token" })
    expect(bookmark.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(bookmark)
    expect(screen.getByRole("button", { name: "Remove Ease token bookmark" }).getAttribute("aria-pressed")).toBe("true")
  })

  it("expands long snippets and calls onInsert", () => {
    const onInsert = vi.fn()
    render(<SnippetCard title="Long" code={LONG_CODE} onInsert={onInsert} />)
    const more = screen.getByRole("button", { name: /Show 3 more lines/ })
    expect(more.getAttribute("aria-expanded")).toBe("false")
    fireEvent.click(more)
    expect(screen.getByRole("button", { name: /Show less/ }).getAttribute("aria-expanded")).toBe("true")
    fireEvent.click(screen.getByRole("button", { name: "Insert" }))
    expect(onInsert).toHaveBeenCalledWith(LONG_CODE)
  })
})
