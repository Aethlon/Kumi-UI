import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import {
  CoordinateInput,
  coordinateInputVariants,
  formatCoordinatePair,
  parseCoordinatePair,
} from "./coordinate-input"

describe("CoordinateInput", () => {
  it("renders X/Y fields and reports typed values", () => {
    const onValueChange = vi.fn()
    render(<CoordinateInput label="Canvas point" onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText("X"), { target: { value: "12.5" } })
    fireEvent.change(screen.getByLabelText("Y"), { target: { value: "-3.25" } })
    expect(onValueChange).toHaveBeenLastCalledWith({ x: "12.5", y: "-3.25" })
    expect(screen.getByText(/X 12\.5/)).toBeTruthy()
  })

  it("swaps X and Y from the swap button", () => {
    const onValueChange = vi.fn()
    render(
      <CoordinateInput
        label="Canvas point"
        defaultValue={{ x: "10", y: "20" }}
        onValueChange={onValueChange}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Swap X and Y" }))
    expect(onValueChange).toHaveBeenCalledWith({ x: "20", y: "10" })
    expect((screen.getByLabelText("X") as HTMLInputElement).value).toBe("20")
  })

  it("shows an error for non-numeric input after blur", () => {
    render(<CoordinateInput label="Canvas point" />)
    const x = screen.getByLabelText("X")
    fireEvent.change(x, { target: { value: "abc" } })
    fireEvent.blur(x)
    expect(screen.getByRole("alert").textContent).toContain("Enter both coordinates")
    expect(x.getAttribute("aria-invalid")).toBe("true")
  })

  it("parses and formats pasted pairs", () => {
    expect(parseCoordinatePair("12.5, -3.25")).toEqual({ x: "12.5", y: "-3.25" })
    expect(parseCoordinatePair("12.5")).toBeNull()
    expect(parseCoordinatePair("a, b")).toBeNull()
    expect(formatCoordinatePair({ x: "1", y: "2" })).toBe("1, 2")
    expect(coordinateInputVariants({ size: "sm" })).toContain("gap-1")
  })

  it("stages the readout reveal and keeps a 44px swap target with a rotating glyph", () => {
    const { container } = render(<CoordinateInput label="Canvas point" defaultValue={{ x: "1", y: "2" }} />)
    const message = container.querySelector('[data-slot="coordinate-input-message"]') as HTMLElement
    expect(message.getAttribute("data-open")).toBe("true")
    expect(message.className).toContain("[grid-template-rows:1fr]")
    expect(message.className).toContain("transition-[grid-template-rows,opacity]")
    expect(message.className).toContain("ease-[var(--ease-smooth)]")
    const swap = screen.getByRole("button", { name: "Swap X and Y" })
    expect(swap.className).toContain("min-h-11")
    expect(swap.className).toContain("active:scale-[0.98]")
    expect(swap.innerHTML).toContain("group-hover/button:rotate-180")
    expect(container.querySelector('[data-slot="coordinate-input-readout"]')?.innerHTML).toContain("bg-rx-emerald")
    expect((screen.getByLabelText("X") as HTMLInputElement).className).toContain("min-h-11")
  })

  it("collapses the message region when the pair is empty and untouched", () => {
    const { container } = render(<CoordinateInput label="Canvas point" />)
    const message = container.querySelector('[data-slot="coordinate-input-message"]') as HTMLElement
    expect(message.getAttribute("data-open")).toBeNull()
    expect(message.className).toContain("[grid-template-rows:0fr]")
    expect(message.className).toContain("opacity-0")
  })
})
