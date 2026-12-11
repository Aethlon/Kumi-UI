import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { SchemaBuilder } from "./schema-builder"
import type { SchemaField } from "./schema-builder.types"
import Example from "./examples/schema-builder"

afterEach(cleanup)

const FIELDS: SchemaField[] = [
  { id: "title", name: "title", type: "string", required: true },
  { id: "score", name: "score", type: "number", required: false },
]

function readout(container: HTMLElement): string {
  return container.querySelector('[data-slot="schema-builder-readout"]')?.textContent ?? ""
}

function fieldNameValues(): string[] {
  return screen
    .getAllByLabelText(/Name of field/)
    .map((input) => (input as HTMLInputElement).value)
}

describe("SchemaBuilder", () => {
  it("renders a row per field with its name, type and required state", () => {
    const { container } = render(<SchemaBuilder defaultValue={FIELDS} />)

    expect(container.querySelector('[data-slot="schema-builder"]')).toBeTruthy()
    expect(fieldNameValues()).toEqual(["title", "score"])
    expect(screen.getAllByText("string").length).toBeGreaterThan(0)
    expect(screen.getAllByText("number").length).toBeGreaterThan(0)
    expect(screen.getByRole("switch", { name: /field 1 as required/ }).getAttribute("aria-checked")).toBe(
      "true",
    )
    expect(screen.getByRole("switch", { name: /field 2 as required/ }).getAttribute("aria-checked")).toBe(
      "false",
    )
    expect(readout(container)).toContain('"name": "title"')
    expect(readout(container)).toContain('"name": "score"')
    expect(screen.getByText("2 fields")).toBeTruthy()
  })

  it("adds a field and shows the blank name fallback in the readout", () => {
    const { container } = render(<SchemaBuilder defaultValue={FIELDS} />)

    fireEvent.click(screen.getByRole("button", { name: /add field/i }))

    expect(screen.getAllByLabelText(/Name of field/)).toHaveLength(3)
    expect(readout(container)).toContain('"name": "field_3"')
    expect(screen.getByText("3 fields")).toBeTruthy()
  })

  it("reflects a required toggle in the readout", () => {
    const { container } = render(<SchemaBuilder defaultValue={FIELDS} />)

    fireEvent.click(screen.getByRole("switch", { name: /field 2 as required/ }))

    expect(readout(container)).toContain(
      '"name": "score",\n    "type": "number",\n    "required": true',
    )
    expect(screen.getByText("2 required")).toBeTruthy()
  })

  it("reorders fields with the move buttons and updates the readout order", () => {
    const { container } = render(<SchemaBuilder defaultValue={FIELDS} />)

    fireEvent.click(screen.getByRole("button", { name: /move field 1 down/i }))

    expect(fieldNameValues()).toEqual(["score", "title"])
    const text = readout(container)
    expect(text.indexOf('"name": "score"')).toBeLessThan(text.indexOf('"name": "title"'))
  })

  it("removes a field via its remove button", () => {
    const { container } = render(<SchemaBuilder defaultValue={FIELDS} />)

    fireEvent.click(screen.getByRole("button", { name: /remove field 1/i }))

    expect(fieldNameValues()).toEqual(["score"])
    expect(readout(container)).not.toContain('"name": "title"')
  })

  it("reports edits through onChange for a controlled parent", () => {
    const onChange = vi.fn()
    render(<SchemaBuilder value={FIELDS} onChange={onChange} />)

    fireEvent.click(screen.getByRole("button", { name: /move field 2 up/i }))

    expect(onChange).toHaveBeenCalledTimes(1)
    expect(onChange.mock.calls[0]?.[0]?.map((field: SchemaField) => field.name)).toEqual([
      "score",
      "title",
    ])
  })

  it("staggers rows in and announces the required count", () => {
    const { container } = render(<SchemaBuilder defaultValue={FIELDS} />)
    expect(
      container.querySelector('[data-slot="schema-builder-rows"]')?.className,
    ).toContain("s02-list-in")
    expect(screen.getByText("1 required").getAttribute("aria-live")).toBe("polite")
  })

  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="schema-builder"]')).toBeTruthy()
    expect(screen.getByText(/FIELDS \/ 4/)).toBeTruthy()
  })
})
