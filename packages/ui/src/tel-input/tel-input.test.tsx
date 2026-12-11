import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TelInput } from "./tel-input"

describe("TelInput", () => {
  it("renders a labelled tel input", () => {
    render(<TelInput label="Phone" />)
    const input = screen.getByLabelText(/Phone/) as HTMLInputElement
    expect(input.type).toBe("tel")
    expect(input.inputMode).toBe("tel")
  })

  it("rejects letters after blur", () => {
    render(<TelInput label="Phone" />)
    const input = screen.getByLabelText(/Phone/)
    fireEvent.change(input, { target: { value: "call-me" } })
    fireEvent.blur(input)
    expect(input.getAttribute("aria-invalid")).toBe("true")
    expect(screen.getByRole("alert").textContent).toContain("letters")
  })

  it("accepts a formatted international number", () => {
    const onValueChange = vi.fn()
    render(<TelInput label="Phone" onValueChange={onValueChange} />)
    const input = screen.getByLabelText(/Phone/)
    fireEvent.change(input, { target: { value: "+1 555 000 1234" } })
    fireEvent.blur(input)
    expect(input.getAttribute("aria-invalid")).toBeFalsy()
    expect(onValueChange).toHaveBeenCalledWith("+1 555 000 1234")
  })
})

describe("TelInput state motion", () => {
  it("reports valid state with a popping status icon and a staged hint", () => {
    const { container, rerender } = render(
      <TelInput label="Phone" hint="Include the country code." value="+1 555 000 1234" />,
    )
    const root = () => container.querySelector('[data-slot="tel-input"]')
    expect(root()?.getAttribute("data-state")).toBe("valid")
    const status = container.querySelector('[data-slot="tel-input-status"]')
    expect(status?.getAttribute("data-state")).toBe("valid")
    expect(status?.className).toContain("s02-pop-in")
    const message = container.querySelector('[data-slot="tel-input-message"]')
    expect(message?.getAttribute("data-state")).toBe("hint")
    expect((message as HTMLElement).style.gridTemplateRows).toBe("1fr")
    expect(message?.className).toContain("grid-template-rows")

    rerender(<TelInput label="Phone" hint="Include the country code." value="555-12" />)
    expect(root()?.getAttribute("data-state")).toBe("idle")
    expect(container.querySelector('[data-slot="tel-input-status"]')).toBeNull()
  })

  it("stages the error after blur with an error state and popping warning", () => {
    const { container } = render(<TelInput label="Phone" hint="Include the country code." />)
    const input = screen.getByLabelText(/Phone/)
    fireEvent.change(input, { target: { value: "call-me" } })
    fireEvent.blur(input)
    expect(container.querySelector('[data-slot="tel-input"]')?.getAttribute("data-state")).toBe("error")
    const message = container.querySelector('[data-slot="tel-input-message"]')
    expect(message?.getAttribute("data-state")).toBe("error")
    expect((message as HTMLElement).style.gridTemplateRows).toBe("1fr")
    const status = container.querySelector('[data-slot="tel-input-status"]')
    expect(status?.getAttribute("data-state")).toBe("error")
    expect(status?.className).toContain("s02-pop-in")
    expect(screen.getByRole("alert").textContent).toContain("letters")
  })
})
