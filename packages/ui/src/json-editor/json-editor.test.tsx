import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { JsonEditor } from "./json-editor"

afterEach(cleanup)

describe("JsonEditor", () => {
  it("formats compact JSON into pretty-printed text", () => {
    const onValueChange = vi.fn()
    render(<JsonEditor label="Config" defaultValue='{"a":1}' onValueChange={onValueChange} />)
    expect(screen.getByText("valid")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Format JSON" }))
    expect(onValueChange).toHaveBeenCalledWith('{\n  "a": 1\n}')
  })

  it("shows an invalid badge and error readout for broken JSON", () => {
    render(<JsonEditor label="Config" defaultValue="{ broken" />)
    expect(screen.getByText("invalid")).toBeTruthy()
    expect(screen.getByRole("alert").textContent?.length).toBeGreaterThan(0)
    expect(screen.getByLabelText("Config").getAttribute("aria-invalid")).toBe("true")
  })

  it("reports validation through onValidate", () => {
    const onValidate = vi.fn()
    render(<JsonEditor label="Config" defaultValue='{"ok":true}' onValidate={onValidate} />)
    fireEvent.click(screen.getByRole("button", { name: "Validate" }))
    expect(onValidate).toHaveBeenCalledWith({ valid: true, error: null })
  })

  it("fires onValueChange on edit", () => {
    const onValueChange = vi.fn()
    render(<JsonEditor label="Config" defaultValue="" onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText("Config"), { target: { value: "{}" } })
    expect(onValueChange).toHaveBeenCalledWith("{}")
  })
})
describe("JsonEditor status feedback", () => {
  it("exposes the invalid state and staged error reveal", () => {
    const { container } = render(<JsonEditor label="Config" defaultValue="{ broken" />)
    expect(container.querySelector('[data-slot="json-editor-status"]')?.getAttribute("data-state")).toBe("invalid")
    const feedback = container.querySelector('[data-slot="json-editor-feedback"]')
    expect(feedback?.getAttribute("data-open")).toBe("true")
    expect(feedback?.className).toContain("[grid-template-rows:1fr]")
    expect(container.querySelector('[data-slot="json-editor-clean"]')?.className).toContain("opacity-0")
  })

  it("opens the parses-cleanly indicator for valid JSON", () => {
    const { container } = render(<JsonEditor label="Config" defaultValue='{"ok":true}' />)
    expect(container.querySelector('[data-slot="json-editor-status"]')?.getAttribute("data-state")).toBe("valid")
    expect(container.querySelector('[data-slot="json-editor-clean"]')?.getAttribute("data-open")).toBe("true")
    expect(container.querySelector('[data-slot="json-editor-feedback"]')?.getAttribute("data-closed")).toBe("true")
  })
})
