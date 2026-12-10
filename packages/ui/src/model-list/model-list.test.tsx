import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ModelList } from "./model-list"
import { ModelListExample } from "./examples/model-list"

const models = [
  { value: "flash", label: "Flash", provider: "Aethlon", tier: "Fast", contextWindow: 256_000, latencyMs: 420, pricePer1M: 0.38 },
  { value: "frontier", label: "Frontier", provider: "North", tier: "Frontier", contextWindow: 1_000_000, latencyMs: 2400, pricePer1M: 10 },
]

describe("ModelList", () => {
  it("renders rows with latency and price meta", () => {
    render(<ModelList models={models} defaultValue="flash" />)
    expect(screen.getByRole("button", { name: /Flash, Aethlon/ }).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText("420MS")).toBeTruthy()
    expect(screen.getByText(/\$0\.38\/1M/)).toBeTruthy()
  })

  it("shows the empty state", () => {
    render(<ModelList models={[]} />)
    expect(screen.getByText("No models available.")).toBeTruthy()
  })

  it("selects a row from the interactive example", () => {
    render(<ModelListExample />)
    fireEvent.click(screen.getByRole("button", { name: /Frontier, North/ }))
    expect(screen.getByRole("button", { name: /Frontier, North/ }).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText(/SELECTED \/ FRONTIER/)).toBeTruthy()
  })

  it("carries hover, press and selection motion on every row", () => {
    const { container } = render(<ModelList models={models} defaultValue="flash" />)
    const row = screen.getByRole("button", { name: /Flash, Aethlon/ })
    expect(row.className).toContain("min-h-11")
    expect(row.className).toContain("active:scale-[0.99]")
    expect(row.className).toContain("motion-reduce:transition-none")
    expect(row.querySelector(".s02-check-pop")).toBeTruthy()
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    fireEvent.click(screen.getByRole("button", { name: /Frontier, North/ }))
    expect(screen.getByRole("button", { name: /Frontier, North/ }).querySelector(".s02-check-pop")).toBeTruthy()
  })
})
