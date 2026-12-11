import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CodeEditor } from "./code-editor"
import Example from "./examples/code-editor"

describe("code-editor", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="code-editor"]')).toBeTruthy()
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

  it("line count follows edits", () => {
    const { container } = render(<CodeEditor filename="a.ts" defaultValue="one" />)
    const root = container.querySelector('[data-slot="code-editor"]')
    expect(root?.getAttribute("data-lines")).toBe("1")
    fireEvent.change(screen.getByRole("textbox", { name: "Editor for a.ts" }), {
      target: { value: "one\ntwo\nthree" },
    })
    expect(root?.getAttribute("data-lines")).toBe("3")
    expect(container.textContent).toContain("3 LINES")
  })

  it("living example stays static under reduced motion and hands over permanently on typing", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    const editor = screen.getByRole("textbox", { name: "Editor for relay-card.tsx" })
    fireEvent.change(editor, { target: { value: "export const mine = true" } })
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
    expect((editor as HTMLTextAreaElement).value).toBe("export const mine = true")
  })
})
