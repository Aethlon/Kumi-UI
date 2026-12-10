import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { PinInput } from "./pin-input"

afterEach(cleanup)

function boxes(container: HTMLElement): HTMLInputElement[] {
  return [...container.querySelectorAll<HTMLInputElement>('input[data-slot="pin-input-box"]')]
}

describe("PinInput", () => {
  it("accepts digits only, auto-advances, and completes", () => {
    const onChange = vi.fn()
    const onComplete = vi.fn()
    const { container } = render(<PinInput label="Device PIN" onChange={onChange} onComplete={onComplete} />)
    const all = boxes(container)
    expect(all).toHaveLength(4)
    fireEvent.change(all[0] as HTMLInputElement, { target: { value: "4" } })
    expect(document.activeElement).toBe(all[1])
    fireEvent.change(all[1] as HTMLInputElement, { target: { value: "x" } })
    expect(onChange).toHaveBeenLastCalledWith("4")
    fireEvent.paste(all[1] as HTMLInputElement, { clipboardData: { getData: () => "829" } })
    expect(onComplete).toHaveBeenCalledWith("4829")
    expect(screen.getByLabelText("Device PIN character 1 of 4")).toBeTruthy()
  })

  it("masks as password when requested", () => {
    const { container } = render(<PinInput label="PIN" mask />)
    expect((boxes(container)[0] as HTMLInputElement).type).toBe("password")
  })

  it("Backspace on an empty box moves to and clears the previous box", () => {
    const onChange = vi.fn()
    const { container } = render(<PinInput label="PIN" defaultValue="48" onChange={onChange} />)
    const all = boxes(container)
    fireEvent.keyDown(all[2] as HTMLInputElement, { key: "Backspace" })
    expect(onChange).toHaveBeenLastCalledWith("4")
    expect(document.activeElement).toBe(all[1])
  })
})
