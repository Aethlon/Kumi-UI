import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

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
})
