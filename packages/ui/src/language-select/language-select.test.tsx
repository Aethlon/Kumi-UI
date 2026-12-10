import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { LanguageSelect } from "./language-select"

describe("LanguageSelect", () => {
  it("renders the selected readout", () => {
    render(<LanguageSelect label="Language" defaultValue="en" />)
    expect(screen.getByRole("combobox", { name: "Language" })).toBeTruthy()
    expect(screen.getByText(/\bEN\b/)).toBeTruthy()
  })

  it("selects an option and reports its value", async () => {
    const onValueChange = vi.fn()
    render(<LanguageSelect label="Language" onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("combobox", { name: "Language" }))
    const option = await screen.findByRole("option", { name: /English/ })
    fireEvent.pointerDown(option)
    fireEvent.pointerUp(option)
    fireEvent.click(option)
    expect(onValueChange).toHaveBeenCalledWith("en")
  })

  it("shows the placeholder when nothing is selected", () => {
    render(<LanguageSelect label="Language" placeholder="Pick one" />)
    expect(screen.getByText("Pick one")).toBeTruthy()
  })
})
