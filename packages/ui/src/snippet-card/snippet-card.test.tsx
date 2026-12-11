import { act, fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SnippetCard } from "./snippet-card"
import Example from "./examples/snippet-card"

/* jsdom reports prefers-reduced-motion: reduce by default; this helper lets a
   test observe the motion-allowed autoplay states. */
function motionEnabled() {
  return vi.spyOn(window, "matchMedia").mockImplementation(
    (query: string) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(() => false),
      }) as unknown as MediaQueryList,
  )
}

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
    const { container } = render(<SnippetCard title="Long" code={LONG_CODE} onInsert={onInsert} />)
    const more = screen.getByRole("button", { name: /Show 3 more lines/ })
    expect(more.getAttribute("aria-expanded")).toBe("false")
    expect(more.className).toContain("min-h-11")
    const region = container.querySelector('[data-slot="snippet-card-more"]')
    expect(region?.className).toContain("grid-rows-[0fr]")
    expect(region?.className).toContain("transition-[grid-template-rows,opacity]")
    expect(container.querySelector('[data-slot="snippet-card"]')?.getAttribute("data-expanded")).toBeNull()
    fireEvent.click(more)
    expect(screen.getByRole("button", { name: /Show less/ }).getAttribute("aria-expanded")).toBe("true")
    expect(container.querySelector('[data-slot="snippet-card"]')?.getAttribute("data-expanded")).toBe("true")
    expect(region?.className).toContain("grid-rows-[1fr]")
    fireEvent.click(screen.getByRole("button", { name: "Insert" }))
    expect(onInsert).toHaveBeenCalledWith(LONG_CODE)
  })

  it("living example expands the long snippet on its autoplay loop", () => {
    vi.useFakeTimers()
    const spy = motionEnabled()
    try {
      render(<Example />)
      expect(screen.getByRole("button", { name: /Show 1 more lines/ }).getAttribute("aria-expanded")).toBe("false")
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getByRole("button", { name: /Show less/ }).getAttribute("aria-expanded")).toBe("true")
    } finally {
      spy.mockRestore()
      vi.useRealTimers()
    }
  })
})
