import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { VariableInput } from "./variable-input"

afterEach(cleanup)

describe("VariableInput", () => {
  it("renders inserted tokens as chips and edits the text", () => {
    const onValueChange = vi.fn()
    render(
      <VariableInput
        label="Greeting"
        defaultValue="Hello {{name}}, you have {{count}} notes"
        onValueChange={onValueChange}
      />,
    )
    expect(screen.getByText("{{name}}")).toBeTruthy()
    expect(screen.getByText("{{count}}")).toBeTruthy()
    expect(screen.getByText(/2 variables/)).toBeTruthy()
    fireEvent.change(screen.getByLabelText("Greeting"), {
      target: { value: "Hi {{name}}" },
    })
    expect(onValueChange).toHaveBeenCalledWith("Hi {{name}}")
  })

  it("inserts a known variable and removes a token chip", () => {
    const onValueChange = vi.fn()
    const onTokenInsert = vi.fn()
    render(
      <VariableInput
        label="Greeting"
        defaultValue="Hello"
        variables={[{ name: "user_name" }, { name: "city" }]}
        onValueChange={onValueChange}
        onTokenInsert={onTokenInsert}
      />,
    )
    const field = screen.getByLabelText("Greeting") as HTMLTextAreaElement
    field.focus()
    field.setSelectionRange(field.value.length, field.value.length)
    fireEvent.click(screen.getByRole("button", { name: "Insert variable user_name" }))
    expect(onTokenInsert).toHaveBeenCalledWith("user_name")
    expect(onValueChange).toHaveBeenCalledWith("Hello{{user_name}}")
  })

  it("removes a token from the text", () => {
    const onValueChange = vi.fn()
    render(<VariableInput label="Greeting" defaultValue="Hello {{name}} !" onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Remove variable name" }))
    expect(onValueChange).toHaveBeenCalledWith("Hello !")
  })

  it("disables the field and insert controls", () => {
    render(<VariableInput label="Greeting" defaultValue="Hello {{name}}" variables={[{ name: "city" }]} disabled />)
    expect(screen.getByLabelText("Greeting")).toHaveProperty("disabled", true)
    expect(screen.getByRole("button", { name: "Insert variable city" })).toHaveProperty("disabled", true)
  })
})
