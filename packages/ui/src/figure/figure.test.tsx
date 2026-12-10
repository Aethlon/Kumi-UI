import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Figure } from "./figure"
import Example from "./examples/figure"

describe("Figure", () => {
  it("renders a semantic figure element with its content", () => {
    const { container } = render(<Figure>chart body</Figure>)
    const el = container.querySelector('[data-slot="figure"]') as HTMLElement
    expect(el.tagName).toBe("FIGURE")
    expect(screen.getByText("chart body")).toBeTruthy()
  })

  it("applies framed chrome and centre alignment", () => {
    const { container } = render(
      <Figure variant="framed" align="center">
        centred chart
      </Figure>,
    )
    const el = container.querySelector('[data-slot="figure"]') as HTMLElement
    expect(el.className).toContain("border-border/35")
    expect(el.className).toContain("mx-auto")
    expect(el.className).toContain("text-center")
  })

  it("switches variant and alignment in the example", () => {
    render(<Example />)
    expect(screen.getByText("Figure framed / Align start")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "center" }))
    expect(screen.getByText("Figure framed / Align center")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "default" }))
    expect(screen.getByText("Figure default / Align center")).toBeTruthy()
  })
})
