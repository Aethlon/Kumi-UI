import { render, screen, fireEvent } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { GenerationCard } from "./generation-card"
import Example from "./examples/generation-card"

describe("GenerationCard", () => {
  it("renders prompt, seed and actions", () => {
    const onUpscale = vi.fn()
    const onVary = vi.fn()
    const onDownload = vi.fn()
    render(
      <GenerationCard prompt="a red kite over dunes" seed={42} model="Flux" onUpscale={onUpscale} onVary={onVary} onDownload={onDownload} />,
    )
    expect(screen.getByText("a red kite over dunes")).toBeTruthy()
    expect(screen.getByText(/SEED 42/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Upscale generation" }))
    fireEvent.click(screen.getByRole("button", { name: "Vary generation" }))
    fireEvent.click(screen.getByRole("button", { name: "Download generation" }))
    expect(onUpscale).toHaveBeenCalledTimes(1)
    expect(onVary).toHaveBeenCalledTimes(1)
    expect(onDownload).toHaveBeenCalledTimes(1)
  })

  it("shows loading progress", () => {
    render(<GenerationCard prompt="working" status="loading" progress={40} />)
    expect(screen.getByText("40%")).toBeTruthy()
  })

  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="generation-card"]')).toBeTruthy()
  })
})
