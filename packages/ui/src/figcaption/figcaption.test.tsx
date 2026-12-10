import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Figcaption } from "./figcaption"
import Example from "./examples/figcaption"

describe("Figcaption", () => {
  it("renders a semantic figcaption element", () => {
    const { container } = render(<Figcaption>Returns by quarter.</Figcaption>)
    const el = container.querySelector('[data-slot="figcaption"]') as HTMLElement
    expect(el.tagName).toBe("FIGCAPTION")
    expect(screen.getByText("Returns by quarter.")).toBeTruthy()
  })

  it("centres the caption with align=center", () => {
    const { container } = render(<Figcaption align="center">centred caption</Figcaption>)
    const el = container.querySelector('[data-slot="figcaption"]') as HTMLElement
    expect(el.className).toContain("justify-center")
    expect(el.className).toContain("text-center")
  })

  it("switches alignment in the example", () => {
    render(<Example />)
    expect(screen.getByText("Caption start")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "end" }))
    expect(screen.getByText("Caption end")).toBeTruthy()
  })
})
