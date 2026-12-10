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

  it("toggles row separators in the example", () => {
    const { container } = render(<Example />)
    expect(screen.getByText("Separators on")).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="kbd-row-separator"]').length).toBeGreaterThan(0)
    fireEvent.click(screen.getByRole("button", { name: "Show separators" }))
    expect(screen.getByText("Separators off")).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="kbd-row-separator"]')).toHaveLength(0)
  })
})
