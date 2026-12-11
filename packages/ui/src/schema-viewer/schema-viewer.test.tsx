import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SchemaViewer } from "./schema-viewer"
import Example from "./examples/schema-viewer"

const writeText = vi.fn(async (_text: string) => undefined)
const fields = [
  { name: "customer_id", type: "string", required: true, description: "Workspace customer" },
  { name: "currency", type: "string", description: "ISO currency code", defaultValue: '"usd"' },
]

describe("schema-viewer", () => {
  it("renders fields with types and required flags", () => {
    render(<SchemaViewer title="Create invoice" fields={fields} />)
    expect(screen.getByText("customer_id")).toBeTruthy()
    expect(screen.getAllByText("string").length).toBeGreaterThan(0)
    expect(screen.getByText("required")).toBeTruthy()
    expect(screen.getByText("optional")).toBeTruthy()
    expect(screen.getByText(/default: "usd"/)).toBeTruthy()
  })

  it("copies a JSON Schema built from the fields", () => {
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true })
    writeText.mockClear()
    render(<SchemaViewer title="Create invoice" fields={fields} />)
    fireEvent.click(screen.getByRole("button", { name: "Copy schema JSON" }))
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('"customer_id"'))
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('"required"'))
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('"Create invoice"'))
  })

  it("copy is a 44px target and the table scrolls internally", () => {
    const { container } = render(<SchemaViewer title="Create invoice" fields={fields} />)
    expect(screen.getByRole("button", { name: "Copy schema JSON" }).className).toContain("min-h-11")
    expect(container.querySelector(".overflow-x-auto")?.className).toContain("overscroll-contain")
    expect(screen.getByText("Create invoice")).toBeTruthy()
  })

  it("example renders the first schema scenario", () => {
    render(<Example />)
    expect(screen.getByText("Create invoice")).toBeTruthy()
    expect(screen.getAllByText("deprecated").length).toBeGreaterThan(0)
  })

  it("shows an empty state with no fields", () => {
    render(<SchemaViewer fields={[]} />)
    expect(screen.getByText("No fields defined.")).toBeTruthy()
  })
})
