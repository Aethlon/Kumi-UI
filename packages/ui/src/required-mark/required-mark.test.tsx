import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { RequiredMark } from "./required-mark"

describe("RequiredMark", () => {
  it("renders an asterisk with screen-reader required text", () => {
    render(<RequiredMark />)
    expect(screen.getByText("(required)")).toBeTruthy()
    expect(screen.getByText("*").getAttribute("aria-hidden")).toBe("true")
  })

  it("supports a custom label and mark", () => {
    render(<RequiredMark label="must fill in">†</RequiredMark>)
    expect(screen.getByText("(must fill in)")).toBeTruthy()
    expect(screen.getByText("†")).toBeTruthy()
  })

  it("exposes a data-slot and tone variant", () => {
    const { container } = render(<RequiredMark tone="brand" />)
    const slot = container.querySelector('[data-slot="required-mark"]')
    expect(slot).toBeTruthy()
    expect(slot?.className).toContain("text-brand")
  })
})
