import { render, screen, fireEvent } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { VariantGrid } from "./variant-grid"
import Example from "./examples/variant-grid"

describe("VariantGrid", () => {
  it("renders a seed × style matrix and selects a cell", () => {
    const onSelect = vi.fn()
    render(<VariantGrid seeds={[1, 2]} styles={["Photo", "Anime"]} onSelect={onSelect} />)
    const cell = screen.getByRole("radio", { name: "Seed 2, style Anime" })
    fireEvent.click(cell)
    expect(onSelect).toHaveBeenCalledWith({ seed: 2, style: "Anime", id: "2::Anime" })
    expect(cell.getAttribute("aria-checked")).toBe("true")
  })

  it("tones cells by style column so hue carries the printed column meaning", () => {
    render(<VariantGrid seeds={[1, 2]} styles={["Photo", "Anime"]} />)

    const firstRowPhoto = screen.getByRole("radio", { name: "Seed 1, style Photo" })
    const secondRowPhoto = screen.getByRole("radio", { name: "Seed 2, style Photo" })
    const anime = screen.getByRole("radio", { name: "Seed 1, style Anime" })

    expect(firstRowPhoto.className).toContain("bg-rx-sky/20")
    expect(secondRowPhoto.className).toContain("bg-rx-sky/20")
    expect(anime.className).toContain("bg-rx-emerald/20")
    expect(firstRowPhoto.className).toContain("min-h-11")
  })

  it("renders its canonical example in the reduced-motion static state and hands over", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="variant-grid"]')).toBeTruthy()
    const shell = container.querySelector("[data-autoplay]") as HTMLElement
    expect(shell.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByText(/CHOSEN 42107 · PHOTO/)).toBeTruthy()

    fireEvent.pointerDown(shell)
    expect(shell.getAttribute("data-autoplay")).toBe("handed-over")

    fireEvent.click(screen.getByRole("radio", { name: "Seed 90210, style Anime" }))
    expect(screen.getByText(/CHOSEN 90210 · ANIME/)).toBeTruthy()
  })
})
