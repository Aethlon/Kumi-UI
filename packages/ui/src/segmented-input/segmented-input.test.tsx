import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { SegmentedInput } from "./segmented-input"
import { segmentedInputBoxVariants } from "./segmented-input.variants"
import Example from "./examples/segmented-input"

afterEach(cleanup)

function boxes(container: HTMLElement): HTMLInputElement[] {
  return [...container.querySelectorAll<HTMLInputElement>('input[data-slot="segmented-input-box"]')]
}

describe("SegmentedInput", () => {
  it("auto-advances focus while typing", () => {
    const onChange = vi.fn()
    const { container } = render(<SegmentedInput label="License key" length={4} onChange={onChange} />)
    const [first, second] = boxes(container)
    expect(first).toBeTruthy()
    fireEvent.change(first as HTMLInputElement, { target: { value: "k" } })
    expect(onChange).toHaveBeenCalledWith("k")
    expect(document.activeElement).toBe(second)
  })

  it("distributes a paste across boxes and completes", () => {
    const onChange = vi.fn()
    const onComplete = vi.fn()
    const { container } = render(
      <SegmentedInput label="License key" length={4} groupSize={2} onChange={onChange} onComplete={onComplete} />
    )
    const all = boxes(container)
    expect(all).toHaveLength(4)
    fireEvent.paste(all[0] as HTMLInputElement, { clipboardData: { getData: () => "KM42" } })
    expect(onChange).toHaveBeenCalledWith("KM42")
    expect(onComplete).toHaveBeenCalledWith("KM42")
    expect(screen.getByText("-")).toBeTruthy()
  })

  it("Backspace clears the current box, then steps back and clears", () => {
    const onChange = vi.fn()
    const { container } = render(<SegmentedInput label="Key" length={3} defaultValue="AB" onChange={onChange} />)
    const all = boxes(container)
    fireEvent.keyDown(all[1] as HTMLInputElement, { key: "Backspace" })
    expect(onChange).toHaveBeenLastCalledWith("A")
    fireEvent.keyDown(all[1] as HTMLInputElement, { key: "Backspace" })
    expect(onChange).toHaveBeenLastCalledWith("")
    expect(document.activeElement).toBe(all[0])
  })

  it("filters characters outside the pattern", () => {
    const onChange = vi.fn()
    const { container } = render(<SegmentedInput label="Digits" length={4} pattern="numeric" onChange={onChange} />)
    fireEvent.change(boxes(container)[0] as HTMLInputElement, { target: { value: "x" } })
    expect(onChange).toHaveBeenCalledWith("")
    fireEvent.change(boxes(container)[0] as HTMLInputElement, { target: { value: "7" } })
    expect(onChange).toHaveBeenLastCalledWith("7")
  })

  it("box size variants expose mobile-friendly dimensions", () => {
    expect(segmentedInputBoxVariants({ size: "sm" })).toContain("h-10")
    expect(segmentedInputBoxVariants({ size: "default" })).toContain("sm:w-11")
    expect(segmentedInputBoxVariants({ size: "default" })).toContain("h-11")
    expect(segmentedInputBoxVariants({ size: "default" })).toContain("w-11")
  })

  it("marks filled boxes and exposes completion state", () => {
    const { container } = render(<SegmentedInput label="Key" length={4} />)
    const root = container.querySelector('[data-slot="segmented-input"]') as HTMLElement
    expect(root.getAttribute("data-complete")).toBeNull()
    const all = boxes(container)
    fireEvent.change(all[0] as HTMLInputElement, { target: { value: "K" } })
    expect((all[0] as HTMLInputElement).getAttribute("data-filled")).toBe("true")
    expect((all[1] as HTMLInputElement).getAttribute("data-filled")).toBeNull()
    fireEvent.paste(all[1] as HTMLInputElement, { clipboardData: { getData: () => "M42" } })
    expect(root.getAttribute("data-complete")).toBe("true")
  })

  it("renders the living example with an autoplay state", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-autoplay]")).toBeTruthy()
  })
})
