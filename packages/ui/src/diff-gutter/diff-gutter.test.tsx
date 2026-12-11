import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { DiffGutter } from "./diff-gutter"

describe("DiffGutter", () => {
  it("generates numbered rows from startLine and count", () => {
    const { container } = render(<DiffGutter startLine={10} count={3} />)
    expect(container.querySelector('[data-slot="diff-gutter"]')).toBeTruthy()
    expect(screen.getByText("10")).toBeTruthy()
    expect(screen.getByText("11")).toBeTruthy()
    expect(screen.getByText("12")).toBeTruthy()
  })

  it("renders dual old/new columns from entries", () => {
    render(
      <DiffGutter
        entries={[
          { value: 4, secondary: 5, kind: "ctx" },
          { value: null, secondary: 6, kind: "add" },
          { value: 5, secondary: null, kind: "del" },
        ]}
      />,
    )
    expect(screen.getByText("4")).toBeTruthy()
    expect(screen.getAllByText("5")).toHaveLength(2)
    expect(screen.getByText("6")).toBeTruthy()
  })

  it("marks the current line", () => {
    const { container } = render(<DiffGutter startLine={1} count={3} currentLine={2} />)
    expect(container.querySelector('[data-current="true"]')).toBeTruthy()
    expect(screen.getByText("2").closest("[data-current]")).toBeTruthy()
  })

  it("takes entries over generated rows", () => {
    render(<DiffGutter startLine={1} count={5} entries={[{ value: 99 }]} />)
    expect(screen.getByText("99")).toBeTruthy()
    expect(screen.queryByText("1")).toBeNull()
  })

  it("tweens the current-line highlight with reduced-motion safety", () => {
    const { container } = render(<DiffGutter startLine={1} count={3} currentLine={2} />)
    const current = container.querySelector('[data-current="true"]')
    expect(current?.className).toContain("bg-brand/10")
    expect(current?.className).toContain("transition-[background-color,color]")
    expect(current?.className).toContain("motion-reduce:transition-none")
  })
})
