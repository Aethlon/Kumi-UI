import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PropsInspector } from "./props-inspector"
import { propsInspectorVariants } from "./props-inspector.variants"
import Example from "./examples/props-inspector"

const ROWS = [
  { id: "label", name: "label", type: "string", value: '"Pay now"', required: true },
  { id: "loading", name: "loading", type: "boolean", value: "false" },
]

describe("PropsInspector", () => {
  it("renders types in dotmatrix and marks required props", () => {
    render(<PropsInspector rows={ROWS} />)
    expect(screen.getByText("string")).toBeTruthy()
    expect(screen.getByText("required")).toBeTruthy()
    expect(screen.getByText("optional")).toBeTruthy()
  })

  it("filters rows and reports selection and copy", async () => {
    const onRowSelect = vi.fn()
    const onCopyValue = vi.fn()
    render(<PropsInspector rows={ROWS} onRowSelect={onRowSelect} onCopyValue={onCopyValue} />)
    fireEvent.change(screen.getByLabelText("Filter props"), { target: { value: "load" } })
    expect(screen.queryByText('"Pay now"')).toBeNull()
    fireEvent.click(screen.getByText("loading"))
    expect(onRowSelect).toHaveBeenCalled()
    fireEvent.click(screen.getByRole("button", { name: "Copy loading value" }))
    expect(onCopyValue).toHaveBeenCalled()
  })

  it("example is interactive and variants are wired", () => {
    render(<Example />)
    fireEvent.click(screen.getByText("amountCents"))
    expect(screen.getByText(/LAST SELECTED: amountCents/)).toBeTruthy()
    expect(propsInspectorVariants({ size: "sm" })).toContain("text-xs")
  })
})
