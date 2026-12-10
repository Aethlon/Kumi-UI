import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { KbdRow } from "./kbd-row"
import Example from "./examples/kbd-row"

describe("KbdRow", () => {
  it("renders each key as a Kbd with a separator between them", () => {
    const { container } = render(<KbdRow keys={["Ctrl", "K"]} label="Open palette" />)
    expect(container.querySelectorAll('[data-slot="kbd"]')).toHaveLength(2)
    expect(container.querySelectorAll('[data-slot="kbd-row-separator"]')).toHaveLength(1)
    expect(screen.getByText("Open palette")).toBeTruthy()
    expect(screen.getByText("K")).toBeTruthy()
  })

  it("omits the separator when separator is null", () => {
    const { container } = render(<KbdRow keys={["G", "D"]} separator={null} />)
    expect(container.querySelector('[data-slot="kbd-row-separator"]')).toBeNull()
  })

  it("renders children as the sequence when keys are omitted", () => {
    render(<KbdRow>custom sequence</KbdRow>)
    expect(screen.getByText("custom sequence")).toBeTruthy()
  })

  it("stays static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getByText("Shortcut palette")).toBeTruthy()
    expect(screen.getByText("K")).toBeTruthy()

    fireEvent.pointerDown(container.querySelector("[data-autoplay]") as HTMLElement)
    expect(container.querySelector('[data-autoplay="handed-over"]')).toBeTruthy()
  })
})
