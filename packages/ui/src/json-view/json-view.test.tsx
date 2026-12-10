import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { JsonView } from "./json-view"

const writeText = vi.fn(async (_text: string) => undefined)
const data = {
  id: "inv_1042",
  amount: 4200,
  customer: { email: "billing@acme.dev", region: "eu-west-1" },
}

describe("json-view", () => {
  it("renders the tree with nested values", () => {
    render(<JsonView data={data} />)
    expect(screen.getByText('"billing@acme.dev"')).toBeTruthy()
    expect(screen.getByText("4200")).toBeTruthy()
  })

  it("folds a subtree when its caret is toggled", () => {
    render(<JsonView data={data} />)
    fireEvent.click(screen.getByRole("button", { name: "Collapse customer" }))
    expect(screen.queryByText('"billing@acme.dev"')).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Expand customer" }))
    expect(screen.getByText('"billing@acme.dev"')).toBeTruthy()
  })

  it("copies the pretty-printed JSON", () => {
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true })
    writeText.mockClear()
    render(<JsonView data={data} />)
    fireEvent.click(screen.getByRole("button", { name: "Copy JSON" }))
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('"amount": 4200'))
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('"billing@acme.dev"'))
  })

  it("switches to raw mode", () => {
    const { container } = render(<JsonView data={data} />)
    fireEvent.click(screen.getByRole("button", { name: "Raw" }))
    expect(container.textContent).toContain('"amount": 4200')
  })
})
