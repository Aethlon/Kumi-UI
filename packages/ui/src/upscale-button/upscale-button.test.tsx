import { render, screen, fireEvent } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { UpscaleButton } from "./upscale-button"
import Example from "./examples/upscale-button"

describe("UpscaleButton", () => {
  it("opens a scale popover and upscales at 2× with a loading state", () => {
    const onUpscale = vi.fn()
    render(<UpscaleButton onUpscale={onUpscale} />)
    fireEvent.click(screen.getByRole("button", { name: /Upscale/ }))
    fireEvent.click(screen.getByRole("button", { name: /2× upscale/ }))
    expect(onUpscale).toHaveBeenCalledWith(2)
    expect(screen.getByText(/WORKING/)).toBeTruthy()
  })

  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="upscale-button"]')).toBeTruthy()
  })
})
