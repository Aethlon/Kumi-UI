import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import Example from "./examples/model-picker"
import { ModelPicker, type ModelPickerModel } from "./model-picker"

afterEach(cleanup)

const MODELS: ModelPickerModel[] = [
  { id: "alpha", label: "Alpha Pro", provider: "Lumen", quality: 0.9, speed: 0.4, price: "$6 / 1M", ttft: "820ms" },
  { id: "beta", label: "Beta Flash", provider: "Lumen", quality: 0.7, speed: 0.9, price: "$0.80 / 1M", ttft: "180ms" },
]

describe("model-picker", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="model-picker"]')).toBeTruthy()
    expect(screen.getByText(/Selected meridian-flash/)).toBeTruthy()
  })

  it("opens the staged popover and selects a model", () => {
    render(<Example />)
    const trigger = screen.getByRole("button", { name: "Select model" })
    expect(trigger.className).toContain("max-sm:min-h-11")
    expect(trigger.getAttribute("aria-expanded")).toBe("false")
    fireEvent.click(trigger)
    expect(trigger.getAttribute("aria-expanded")).toBe("true")
    const active = screen.getByRole("button", { name: /^Meridian Flash,/ })
    expect(active.getAttribute("aria-pressed")).toBe("true")
    expect(active.getAttribute("data-selected")).toBe("true")
    expect(active.querySelector(".s02-check-pop")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /^Atlas Deep,/ }))
    expect(screen.getByText(/Selected atlas-deep/)).toBeTruthy()
  })

  it("lights the meters of the hovered row and pops the latency readout", () => {
    render(<ModelPicker models={MODELS} defaultValue="beta" />)
    fireEvent.click(screen.getByRole("button", { name: "Select model" }))
    const row = screen.getByRole("button", { name: /^Alpha Pro,/ })
    expect(document.querySelector('[data-filled="true"]')).toBeNull()
    fireEvent.mouseEnter(row)
    expect(row.querySelector('[data-active="true"]')).toBeTruthy()
    expect(row.querySelectorAll('[data-filled="true"]').length).toBeGreaterThan(0)
    expect(screen.getByText(/~820ms/).className).toContain("s02-pop-in")
  })

  it("toggles extended thinking from the footer switch", () => {
    render(<ModelPicker models={MODELS} />)
    fireEvent.click(screen.getByRole("button", { name: "Select model" }))
    const toggle = screen.getByRole("switch", { name: "Extended thinking" })
    expect(toggle.getAttribute("aria-checked")).toBe("false")
    fireEvent.click(toggle)
    expect(toggle.getAttribute("aria-checked")).toBe("true")
  })

  it("living example marks its autoplay state and hands over on interaction", () => {
    render(<Example />)
    const root = document.querySelector("[data-autoplay]") as HTMLElement
    expect(root.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(root)
    expect(root.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
