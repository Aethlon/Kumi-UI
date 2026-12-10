import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { OtpField } from "./otp-field"

afterEach(cleanup)

function boxes(container: HTMLElement): HTMLInputElement[] {
  return [...container.querySelectorAll<HTMLInputElement>('input[data-slot="otp-field-box"]')]
}

describe("OtpField", () => {
  it("distributes a pasted code, groups it, and fires onComplete", () => {
    const onChange = vi.fn()
    const onComplete = vi.fn()
    const { container } = render(<OtpField label="One-time code" onChange={onChange} onComplete={onComplete} />)
    const all = boxes(container)
    expect(all).toHaveLength(6)
    expect((all[0] as HTMLInputElement).getAttribute("autocomplete")).toBe("one-time-code")
    fireEvent.paste(all[0] as HTMLInputElement, { clipboardData: { getData: () => "KM48-29" } })
    expect(onChange).toHaveBeenCalledWith("KM4829")
    expect(onComplete).toHaveBeenCalledWith("KM4829")
    expect(screen.getByText("-")).toBeTruthy()
  })

  it("typing advances and Backspace steps back", () => {
    const onChange = vi.fn()
    const { container } = render(<OtpField label="Code" defaultValue="KM" onChange={onChange} />)
    const all = boxes(container)
    fireEvent.keyDown(all[2] as HTMLInputElement, { key: "Backspace" })
    expect(onChange).toHaveBeenLastCalledWith("K")
    expect(document.activeElement).toBe(all[1])
    fireEvent.change(all[1] as HTMLInputElement, { target: { value: "9" } })
    expect(onChange).toHaveBeenLastCalledWith("K9")
    expect(document.activeElement).toBe(all[2])
  })

  it("hides the separator when separator is false", () => {
    render(<OtpField label="Code" separator={false} />)
    expect(screen.queryByText("-")).toBeNull()
  })
})
