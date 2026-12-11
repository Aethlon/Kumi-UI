import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { EditableValue } from "./editable-value"

afterEach(cleanup)

describe("EditableValue", () => {
  it("displays a grouped numeric readout with suffix and saves on Enter", () => {
    const onSave = vi.fn()
    render(<EditableValue defaultValue={1280} suffix="tokens" onSave={onSave} ariaLabel="Edit tokens" />)
    expect(screen.getByText("1,280")).toBeTruthy()
    expect(screen.getByText("tokens")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Edit tokens/ }))
    const input = screen.getByLabelText("Edit tokens") as HTMLInputElement
    expect(input.value).toBe("1280")
    fireEvent.change(input, { target: { value: "2048" } })
    fireEvent.keyDown(input, { key: "Enter" })
    expect(onSave).toHaveBeenCalledWith("2048")
    expect(screen.getByText("2,048")).toBeTruthy()
  })

  it("rejects non-numeric drafts and cancels on Escape", () => {
    const onSave = vi.fn()
    render(<EditableValue defaultValue="10" onSave={onSave} ariaLabel="Edit budget" />)
    fireEvent.click(screen.getByRole("button", { name: /Edit budget/ }))
    const input = screen.getByLabelText("Edit budget")
    fireEvent.change(input, { target: { value: "abc" } })
    fireEvent.keyDown(input, { key: "Enter" })
    expect(onSave).not.toHaveBeenCalled()
    expect(screen.getByRole("alert").textContent).toContain("valid number")
    fireEvent.keyDown(input, { key: "Escape" })
    expect(screen.getByText("10")).toBeTruthy()
  })

  it("exposes editing state and a 44px trigger with a non-hover-only edit icon", () => {
    render(<EditableValue defaultValue="42" suffix="tokens" ariaLabel="Edit tokens" />)
    const root = screen.getByText("tokens").closest('[data-slot="editable-value"]') as HTMLElement
    expect(root.getAttribute("data-editing")).toBe("false")
    const trigger = screen.getByRole("button", { name: /Edit tokens/ })
    expect(trigger.className).toContain("min-h-11")
    expect(trigger.className).toContain("active:scale-[0.98]")
    expect(trigger.querySelector("svg")?.getAttribute("class") ?? trigger.querySelector("svg")?.className.baseVal).toContain("opacity-60")
    fireEvent.click(trigger)
    expect(root.getAttribute("data-editing")).toBe("true")
  })

  it("reveals the validation error in a staged grid-rows container", () => {
    const { container } = render(<EditableValue defaultValue="10" ariaLabel="Edit budget" />)
    fireEvent.click(screen.getByRole("button", { name: /Edit budget/ }))
    const input = screen.getByLabelText("Edit budget")
    fireEvent.change(input, { target: { value: "abc" } })
    fireEvent.keyDown(input, { key: "Enter" })
    const slot = container.querySelector('[data-slot="editable-value-error"]')
    expect(slot?.className).toContain("grid-rows-[1fr]")
    expect(screen.getByRole("alert").className).toContain("s02-pop-in")
  })

  it("uses a custom formatter for display", () => {
    render(<EditableValue defaultValue="0.5" type="text" format={(raw) => raw + "x"} ariaLabel="Edit ratio" />)
    expect(screen.getByText("0.5x")).toBeTruthy()
  })
})
