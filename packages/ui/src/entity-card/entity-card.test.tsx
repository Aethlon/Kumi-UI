import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import "@testing-library/jest-dom/vitest"

import { EntityCard } from "./entity-card"
import Example from "./examples/entity-card"

describe("EntityCard", () => {
  it("renders label, kind word and mentions", () => {
    render(
      <EntityCard
        entity={{ id: "E-1", label: "Atlas Agent", type: "product", mentions: 742, confidence: 0.94 }}
      />,
    )
    expect(screen.getByText("Atlas Agent")).toBeTruthy()
    expect(screen.getByText("PRODUCT")).toBeTruthy()
    expect(screen.getByText(/742 MENTIONS/)).toBeTruthy()
    expect(screen.getByText("94%")).toBeTruthy()
    expect(screen.getByText("#E-1")).toBeTruthy()
  })

  it("omits the confidence bar when confidence is absent", () => {
    render(
      <EntityCard entity={{ id: "E-2", label: "Berlin", type: "place", mentions: 10 }} />,
    )
    expect(screen.getByText("PLACE")).toBeTruthy()
    expect(screen.queryByText(/%$/)).toBeNull()
  })

  it("selects on click and Space when onSelect is set", () => {
    const onSelect = vi.fn()
    render(
      <EntityCard
        entity={{ id: "E-3", label: "Mira Chen", type: "person", mentions: 5 }}
        onSelect={onSelect}
      />,
    )
    const card = screen.getByRole("button")
    fireEvent.click(card)
    fireEvent.keyDown(card, { key: " " })
    expect(onSelect).toHaveBeenCalledTimes(2)
  })

  it("example selection updates the live readout", () => {
    render(<Example />)
    fireEvent.click(screen.getByText("Berlin"))
    expect(screen.getByText(/SELECTED #E-2210/)).toBeTruthy()
  })

  it("example hands over permanently on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
