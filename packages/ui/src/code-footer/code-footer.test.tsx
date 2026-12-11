import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CodeFooter } from "./code-footer"
import Example from "./examples/code-footer"

describe("CodeFooter", () => {
  it("derives line and character counts from code", () => {
    const { container } = render(<CodeFooter code={"one\ntwo\nthree"} cursorLine={3} cursorColumn={2} />)
    expect(container.querySelector('[data-slot="code-footer"]')).toBeTruthy()
    expect(screen.getByText("Ln 3, Col 2")).toBeTruthy()
    expect(screen.getByText("3 lines")).toBeTruthy()
    expect(screen.getByText("13 chars")).toBeTruthy()
  })

  it("prefers explicit counts over derived ones", () => {
    render(<CodeFooter code="one line" lineCount={42} charCount={900} />)
    expect(screen.getByText("42 lines")).toBeTruthy()
    expect(screen.getByText("900 chars")).toBeTruthy()
  })

  it("shows language, encoding and branch when given", () => {
    render(<CodeFooter language="TypeScript" encoding="UTF-8" branch="main" />)
    expect(screen.getByText("TypeScript")).toBeTruthy()
    expect(screen.getByText("UTF-8")).toBeTruthy()
    expect(screen.getByText("main")).toBeTruthy()
  })

  it("updates the caret readout when the cursor moves", () => {
    const { rerender } = render(<CodeFooter code={"one\ntwo"} cursorLine={1} cursorColumn={1} />)
    expect(screen.getByText("Ln 1, Col 1")).toBeTruthy()
    rerender(<CodeFooter code={"one\ntwo"} cursorLine={2} cursorColumn={3} />)
    expect(screen.getByText("Ln 2, Col 3")).toBeTruthy()
    expect(screen.getByLabelText("Line 2, column 3")).toBeTruthy()
  })

  it("living example starts at line 1, stays static under reduced motion, and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    expect(screen.getByText("Ln 1, Col 1")).toBeTruthy()
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("renders only the caret readout without code or counts", () => {
    render(<CodeFooter />)
    expect(screen.getByText("Ln 1, Col 1")).toBeTruthy()
    expect(screen.queryByText(/lines/)).toBeNull()
  })
})
