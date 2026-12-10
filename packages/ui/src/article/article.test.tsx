import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import {
  Article,
  ArticleFooter,
  ArticleHeader,
  ArticleMeta,
  ArticleTitle,
} from "./article"
import Example from "./examples/article"

describe("Article", () => {
  it("renders semantic article shell with header, meta and footer slots", () => {
    const { container } = render(
      <Article>
        <ArticleHeader>
          <ArticleTitle>Shell title</ArticleTitle>
          <ArticleMeta>
            <span>DEC 10, 2026</span>
          </ArticleMeta>
        </ArticleHeader>
        <ArticleFooter>Footer</ArticleFooter>
      </Article>,
    )
    expect(container.querySelector("article[data-slot='article']")).toBeTruthy()
    expect(container.querySelector("[data-slot='article-header']")?.tagName).toBe("HEADER")
    expect(container.querySelector("[data-slot='article-title']")?.tagName).toBe("H2")
    expect(container.querySelector("[data-slot='article-footer']")?.tagName).toBe("FOOTER")
    expect(screen.getByText("Shell title")).toBeTruthy()
  })

  it("toggles shell variant in the example", () => {
    render(<Example />)
    expect(screen.getByText("SHELL DEFAULT")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "quiet" }))
    expect(screen.getByText("SHELL QUIET")).toBeTruthy()
  })

  it("highlights the shell when a child takes focus", () => {
    const { container } = render(
      <Article>
        <a href="#release">Release notes</a>
      </Article>,
    )
    expect(container.querySelector("article")?.className).toContain(
      "focus-within:border-border/60",
    )
  })
})

/* jsdom reports prefers-reduced-motion: reduce by default; this helper lets a
   test observe the motion-allowed states without touching wall-clock timers. */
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

describe("Article living example", () => {
  it("stays static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")

    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("pauses on hover when motion is allowed", () => {
    const spy = motionEnabled()
    const { container } = render(<Example />)
    spy.mockRestore()

    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("on")

    fireEvent.pointerEnter(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("paused")
  })
})
