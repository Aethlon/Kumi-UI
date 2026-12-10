import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ArgumentInput } from "./argument-input"

afterEach(cleanup)

describe("ArgumentInput", () => {
  it("edits positional values in order", () => {
    const onValueChange = vi.fn()
    render(
      <ArgumentInput
        label="Command args"
        definitions={[
          { label: "Output path", required: true },
          { label: "Format", type: "select", options: ["json", "text"] },
        ]}
        defaultValue={["report.json", "json"]}
        onValueChange={onValueChange}
      />,
    )
    expect(screen.getByText("2 arguments")).toBeTruthy()
    fireEvent.change(screen.getByLabelText(/Output path/), { target: { value: "out.json" } })
    expect(onValueChange).toHaveBeenCalledWith(["out.json", "json"])
    fireEvent.change(screen.getByLabelText(/Format/), { target: { value: "text" } })
    expect(onValueChange).toHaveBeenLastCalledWith(["out.json", "text"])
  })

  it("adds and removes rows", () => {
    const onValueChange = vi.fn()
    render(<ArgumentInput label="Args" defaultValue={["one"]} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Add argument" }))
    expect(onValueChange).toHaveBeenCalledWith(["one", ""])
    fireEvent.click(screen.getByRole("button", { name: "Remove argument 1" }))
    expect(onValueChange).toHaveBeenLastCalledWith([""])
  })

  it("disables fields, add, and remove controls", () => {
    render(<ArgumentInput label="Args" defaultValue={["one", "two"]} disabled />)
    expect(screen.getByLabelText(/Argument 1/)).toHaveProperty("disabled", true)
    expect(screen.getByRole("button", { name: "Add argument" })).toHaveProperty("disabled", true)
    expect(screen.getByRole("button", { name: "Remove argument 1" })).toHaveProperty("disabled", true)
  })
})
