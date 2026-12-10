import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { MetaRow } from "./meta-row"
import { metaRowValueVariants, metaRowVariants } from "./meta-row.variants"
import Example from "./examples/meta-row"

describe("MetaRow", () => {
  it("renders dl pairs with dotmatrix labels and toned values", () => {
    const { container } = render(
      <MetaRow
        items={[
          { label: "Run", value: "#A013F" },
          { label: "Checks", value: "12/12", tone: "emerald" },
        ]}
      />,
    )
    const root = container.querySelector('[data-slot="meta-row"]')
    expect(root?.tagName).toBe("DL")
    expect(container.querySelectorAll("dt")).toHaveLength(2)
    expect(container.querySelectorAll("dd")).toHaveLength(2)
    expect(screen.getByText("Run")).toBeTruthy()
    const values = container.querySelectorAll('[data-slot="meta-row-value"]')
    expect(values[1]?.className).toContain("text-rx-emerald")
    expect(values[0]?.className).toContain("font-dotmatrix")
    expect(container.querySelectorAll('[data-slot="meta-row-separator"]')).toHaveLength(1)
  })

  it("renders nothing for empty items", () => {
    const { container } = render(<MetaRow items={[]} />)
    expect(container.querySelector('[data-slot="meta-row"]')).toBeNull()
  })

  it("exposes token-only variants", () => {
    expect(metaRowVariants({})).toContain("flex-wrap")
    expect(metaRowValueVariants({ tone: "brand" })).toContain("text-brand")
  })
})

describe("MetaRowExample", () => {
  it("cycles the separator", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "slash" }))
    expect(screen.getByText(/Separator slash/)).toBeTruthy()
    expect(screen.getByText("12/12")).toBeTruthy()
  })

  it("stagers pairs in and parks the living example under reduced motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="meta-row"]')?.className).toContain("s02-list-in")
    expect(container.querySelector('[data-slot="meta-row-separator"]')?.className).toContain(
      "s02-pop-in",
    )

    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
