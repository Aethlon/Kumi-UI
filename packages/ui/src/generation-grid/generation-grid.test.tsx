import { render, screen, fireEvent } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { GenerationGrid } from "./generation-grid"
import Example from "./examples/generation-grid"

const items = [
  { id: "a", prompt: "alpha result", seed: 1 },
  { id: "b", prompt: "beta result", seed: 2 },
]

describe("GenerationGrid", () => {
  it("renders cards, placeholders and a count", () => {
    const { container } = render(<GenerationGrid items={items} loadingCount={1} />)
    expect(screen.getByText("alpha result")).toBeTruthy()
    expect(screen.getByText(/03 RESULTS/)).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="generation-grid-placeholder"]')).toHaveLength(1)
  })

  it("reports selection and upscale by id", () => {
    const onSelect = vi.fn()
    const onUpscale = vi.fn()
    render(<GenerationGrid items={items} onSelect={onSelect} onUpscale={onUpscale} />)
    fireEvent.click(screen.getByRole("button", { name: /select generation: alpha/i }))
    expect(onSelect).toHaveBeenCalledWith("a")
    fireEvent.click(screen.getAllByRole("button", { name: "Upscale generation" })[0])
    expect(onUpscale).toHaveBeenCalledWith("a")
  })

  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="generation-grid"]')).toBeTruthy()
  })
})
