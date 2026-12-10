import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CodeFooter } from "./code-footer"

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

  it("renders only the caret readout without code or counts", () => {
    render(<CodeFooter />)
    expect(screen.getByText("Ln 1, Col 1")).toBeTruthy()
    expect(screen.queryByText(/lines/)).toBeNull()
  })
})
