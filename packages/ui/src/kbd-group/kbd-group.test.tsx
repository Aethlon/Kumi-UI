import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { KbdGroup } from "./kbd-group"
import Example from "./examples/kbd-group"

describe("KbdGroup", () => {
  it("renders a titled list of shortcut rows from items", () => {
    const { container } = render(
      <KbdGroup
        title="Keyboard shortcuts"
        meta="2 shortcuts"
        items={[
          { label: "Open palette", keys: ["Ctrl", "K"] },
          { label: "Save draft", keys: ["Ctrl", "S"] },
        ]}
      />,
    )
    expect(screen.getByText("Keyboard shortcuts")).toBeTruthy()
    expect(screen.getByText("2 shortcuts")).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="kbd-row"]')).toHaveLength(2)
    expect(screen.getByText("Save draft")).toBeTruthy()
  })

  it("falls back to children when items are omitted", () => {
    render(<KbdGroup title="Shortcuts">custom rows</KbdGroup>)
    expect(screen.getByText("custom rows")).toBeTruthy()
  })

  it("supports the separator loop in the example and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getByText("Separators on")).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="kbd-row-separator"]').length).toBeGreaterThan(0)

    fireEvent.pointerDown(container.querySelector("[data-autoplay]") as HTMLElement)
    expect(container.querySelector('[data-autoplay="handed-over"]')).toBeTruthy()
  })
})
