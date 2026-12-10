import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ModelCard } from "./model-card"
import { ModelCardExample } from "./examples/model-card"

const model = {
  label: "Flash",
  provider: "Aethlon",
  tier: "Fast",
  contextWindow: 256_000,
  contextScale: 1_000_000,
  inputPricePer1M: 0.15,
  outputPricePer1M: 0.6,
  latencyMs: 420,
  tags: ["Streaming"],
}

describe("ModelCard", () => {
  it("renders context, prices, and latency", () => {
    render(<ModelCard model={model} />)
    expect(screen.getByText("Flash")).toBeTruthy()
    expect(screen.getByRole("meter").getAttribute("aria-valuemax")).toBe("1000000")
    expect(screen.getByText("$0.15")).toBeTruthy()
    expect(screen.getByText("$0.60")).toBeTruthy()
    expect(screen.getByText(/420MS/)).toBeTruthy()
  })

  it("disables the action when selected", () => {
    render(<ModelCard model={model} selected onSelect={() => undefined} />)
    const button = screen.getByRole("button", { name: /Selected/ })
    expect((button as HTMLButtonElement).disabled).toBe(true)
  })

  it("selects a card from the interactive example", () => {
    render(<ModelCardExample />)
    fireEvent.click(screen.getByRole("button", { name: "Select model" }))
    expect(screen.getAllByRole("button", { name: /Selected/ })).toHaveLength(1)
  })

  it("tweens selection and stages metric updates", () => {
    const { container, rerender } = render(<ModelCard model={model} onSelect={() => undefined} />)
    expect(container.querySelector('[data-slot="model-card"]')?.className).toContain("s02-reveal")
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    expect(screen.getByRole("button", { name: /Select model/ }).className).toContain("min-h-11")

    rerender(<ModelCard model={model} selected onSelect={() => undefined} />)
    expect(container.querySelector('[data-slot="model-card"]')?.className).toContain("border-brand/60")
    expect(container.querySelector(".s02-check-pop")).toBeTruthy()
    expect(container.innerHTML).toContain("motion-reduce:transition-none")
  })
})
