import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { MarkdownRenderer } from "./markdown-renderer"
import Example from "./examples/markdown-renderer"

describe("markdown-renderer", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Example />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })

  it("renders headings, bold, inline code, list items and links from the safe subset", () => {
    const { container } = render(
      <MarkdownRenderer
        content={[
          "## Result",
          "Shipped **one shell** with `Field`.",
          "",
          "- Reused tokens",
          "",
          "See [the guide](https://example.com) for details.",
        ].join("\n")}
      />,
    )
    expect(screen.getByRole("heading", { level: 2, name: "Result" })).toBeTruthy()
    expect(screen.getByText("one shell").tagName).toBe("STRONG")
    expect(screen.getByText("Field").tagName).toBe("CODE")
    expect(screen.getByText("Reused tokens")).toBeTruthy()

    const link = screen.getByRole("link", { name: "the guide" })
    expect(link.getAttribute("href")).toBe("https://example.com")
    expect(link.className).toContain("focus-visible:ring-3")
    expect(link.className).toContain("transition-[color,text-decoration-color]")

    const root = container.querySelector('[data-slot="markdown-renderer"]')
    expect(root?.className).toContain("s02-list-in")
    expect(root?.className).toContain("min-w-0")
  })

  it("never emits raw HTML from content", () => {
    render(<MarkdownRenderer content={"<img src=x onerror=alert(1)>"} />)
    expect(document.querySelector("img")).toBeNull()
    expect(screen.getByText(/<img src=x/)).toBeTruthy()
  })
})
