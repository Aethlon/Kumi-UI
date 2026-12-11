import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CodeBlock } from "./code-block"
import Example from "./examples/code-block"

describe("code-block", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="code-block"]')).toBeTruthy()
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

  it("copying swaps the glyph for a printed Copied word", async () => {
    render(<CodeBlock filename="a.ts" language="ts" code={"const x = 1\nconst y = 2"} />)
    fireEvent.click(screen.getByRole("button", { name: "Copy code" }))
    expect(await screen.findByRole("button", { name: "Copied" })).toBeTruthy()
    expect(screen.getByText("Copied")).toBeTruthy()
  })

  it("highlighted lines carry the brand wash and stay read-only text", () => {
    render(<CodeBlock code={"const x = 1\nconst y = 2"} highlightLines={[2]} />)
    const line = screen.getByText("const y = 2").closest("div")
    expect(line?.className).toContain("bg-brand/10")
    expect(screen.getByText("const x = 1").closest("div")?.className).not.toContain("bg-brand/10")
  })

  it("living example stays static under reduced motion and hands over on copy", async () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(screen.getByRole("button", { name: "Copy code" }))
    fireEvent.click(screen.getByRole("button", { name: "Copy code" }))
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
    expect(await screen.findByText("Copied")).toBeTruthy()
  })
})
