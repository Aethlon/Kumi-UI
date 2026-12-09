import { render, screen, fireEvent } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { StylePicker } from "./style-picker"
import Example from "./examples/style-picker"

describe("StylePicker", () => {
  it("selects a preset and reports it", () => {
    const onValueChange = vi.fn()
    render(<StylePicker onValueChange={onValueChange} />)
    const anime = screen.getByRole("radio", { name: "Anime" })
    fireEvent.click(anime)
    expect(onValueChange).toHaveBeenCalledWith("anime")
    expect(anime.getAttribute("aria-checked")).toBe("true")
  })

  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="style-picker"]')).toBeTruthy()
  })
})
