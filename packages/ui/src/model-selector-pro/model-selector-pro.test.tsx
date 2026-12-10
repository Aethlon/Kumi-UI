import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ModelSelectorPro } from "./model-selector-pro"
import { ModelSelectorProExample } from "./examples/model-selector-pro"

const models = [
  { value: "flash", label: "Flash", provider: "Aethlon", tier: "Fast", contextWindow: 256_000, inputPricePer1M: 0.15, outputPricePer1M: 0.6, latencyMs: 420 },
  { value: "frontier", label: "Frontier", provider: "North", tier: "Frontier", contextWindow: 1_000_000, inputPricePer1M: 5, outputPricePer1M: 15, latencyMs: 2400 },
]

describe("ModelSelectorPro", () => {
  it("renders search, trigger, and selected meta", () => {
    render(<ModelSelectorPro models={models} defaultValue="flash" />)
    expect(screen.getByLabelText("Search models")).toBeTruthy()
    expect(screen.getByText("256K CTX")).toBeTruthy()
    expect(screen.getByText("IN $0.15/1M")).toBeTruthy()
    expect(screen.getByText("420MS")).toBeTruthy()
  })

  it("filters by the search input without losing the selection", () => {
    render(<ModelSelectorPro models={models} defaultValue="flash" />)
    const search = screen.getByLabelText("Search models")
    fireEvent.change(search, { target: { value: "front" } })
    expect((search as HTMLInputElement).value).toBe("front")
    expect(screen.getByText("256K CTX")).toBeTruthy()
  })

  it("updates the meta line from the interactive example", () => {
    render(<ModelSelectorProExample />)
    expect(screen.getByText("512K CTX")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Next model" }))
    expect(screen.getByText("1M CTX")).toBeTruthy()
  })
})
