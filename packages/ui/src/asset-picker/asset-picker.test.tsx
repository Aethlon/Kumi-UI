import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AssetPicker } from "./asset-picker"
import Example from "./examples/asset-picker"

describe("asset-picker", () => {
  it("renders the searchable picker with a seeded selection", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="asset-picker"]')).toBeTruthy()
    expect(screen.getByLabelText("Search assets")).toBeTruthy()
    expect(screen.getByText(/1 selected/)).toBeTruthy()
  })

  it("filters assets as the query changes, then clears", () => {
    render(<Example />)
    const input = screen.getByLabelText("Search assets")
    fireEvent.change(input, { target: { value: "voice" } })
    expect(screen.getByText("voice-note.aac")).toBeTruthy()
    expect(screen.queryByText("relay-hero.png")).toBeNull()
    fireEvent.change(input, { target: { value: "nothing-matches-this" } })
    expect(screen.getByText(/No assets match/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Clear filter" }))
    expect(screen.getByText("relay-hero.png")).toBeTruthy()
  })

  it("confirms the multi-selection from the footer", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("checkbox", { name: /Select poster-variant/ }))
    fireEvent.click(screen.getByRole("button", { name: /Confirm \(2\)/ }))
    expect(screen.getByText(/Confirmed 2: relay-hero\.png, poster-variant\.png/)).toBeTruthy()
  })

  it("disables confirm with an empty selection", () => {
    const { assets } = { assets: [] as never[] }
    render(<AssetPicker assets={assets} />)
    const confirm = screen.getByRole("button", { name: "Confirm" })
    expect((confirm as HTMLButtonElement).disabled).toBe(true)
  })
})
