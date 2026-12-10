import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ParameterInput } from "./parameter-input"

afterEach(cleanup)

const parameters = [
  { name: "model", label: "Model", type: "string" as const, required: true, placeholder: "Model name" },
  { name: "temperature", label: "Temperature", type: "number" as const },
  { name: "stream", label: "Stream", type: "boolean" as const },
  {
    name: "mode",
    label: "Mode",
    type: "select" as const,
    options: ["fast", { value: "deep", label: "Deep thinking" }],
  },
]

describe("ParameterInput", () => {
  it("edits string and number fields into one record", () => {
    const onValueChange = vi.fn()
    render(<ParameterInput label="Run" parameters={parameters} defaultValue={{ model: "kumi-1" }} onValueChange={onValueChange} />)
    expect(screen.getByText("1/4 set")).toBeTruthy()
    expect(screen.getByText("(required)")).toBeTruthy()
    fireEvent.change(screen.getByLabelText(/Model/), { target: { value: "kumi-2" } })
    expect(onValueChange).toHaveBeenCalledWith(expect.objectContaining({ model: "kumi-2" }))
    fireEvent.change(screen.getByLabelText(/Temperature/), { target: { value: "0.7" } })
    expect(onValueChange).toHaveBeenLastCalledWith(expect.objectContaining({ model: "kumi-2", temperature: "0.7" }))
  })

  it("toggles booleans with aria-pressed and picks select values", () => {
    const onValueChange = vi.fn()
    render(<ParameterInput label="Run" parameters={parameters} onValueChange={onValueChange} />)
    const toggle = screen.getByLabelText(/Stream/)
    expect(toggle.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(toggle)
    expect(onValueChange).toHaveBeenCalledWith(expect.objectContaining({ stream: "true" }))
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "deep" } })
    expect(onValueChange).toHaveBeenLastCalledWith(expect.objectContaining({ mode: "deep" }))
  })

  it("reports settled fields on the root and the progress meter", () => {
    const { container } = render(
      <ParameterInput label="Run" parameters={parameters} defaultValue={{ model: "kumi-1" }} />
    )
    const root = container.querySelector('[data-slot="parameter-input"]')
    expect(root?.getAttribute("data-filled")).toBe("1")
    expect(root?.getAttribute("data-total")).toBe("4")
    const meter = container.querySelector('[data-slot="parameter-input-progress"] > div') as HTMLElement
    expect(meter.style.width).toBe("25%")
    expect(meter.className).toContain("transition-[width]")
    expect(meter.className).toContain("motion-reduce:transition-none")
  })

  it("shows an empty state and disables every field", () => {
    const { rerender } = render(<ParameterInput label="Run" parameters={[]} />)
    expect(screen.getByText("No parameters defined.")).toBeTruthy()
    rerender(<ParameterInput label="Run" parameters={parameters} disabled />)
    expect(screen.getByLabelText(/Model/)).toHaveProperty("disabled", true)
    expect(screen.getByLabelText(/Stream/)).toHaveProperty("disabled", true)
  })
})
