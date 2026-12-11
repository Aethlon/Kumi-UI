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

  it("gives the trigger and scale options 44px touch targets on touch screens", () => {
    render(<UpscaleButton />)
    const trigger = screen.getByRole("button", { name: /Upscale/ })
    expect(trigger.className).toContain("min-h-11")

    fireEvent.click(trigger)
    const option = screen.getByRole("button", { name: /2× upscale/ })
    expect(option.className).toContain("min-h-11")
    expect(option.className).toContain("active:scale-[0.98]")
  })

  it("renders its canonical example in the reduced-motion static state", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="upscale-button"]')).toBeTruthy()
    const shell = container.querySelector("[data-autoplay]")
    expect(shell?.getAttribute("data-autoplay")).toBe("static")

    fireEvent.pointerDown(shell as HTMLElement)
    expect(shell?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
