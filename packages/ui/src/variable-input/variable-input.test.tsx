import { cleanup, fireEvent, render, screen, within } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { VariableInput } from "./variable-input"
import Example from "./examples/variable-input"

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
    const chips = screen.getByRole("list", { name: "Inserted variables" })
    expect(within(chips).getByText("{{name}}")).toBeTruthy()
    expect(within(chips).getByText("{{count}}")).toBeTruthy()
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

  it("exposes token state, a 44px touch target and an eased chip reveal", () => {
    const { container } = render(
      <VariableInput label="Greeting" defaultValue="Hello {{name}}" variables={[{ name: "city" }]} />,
    )
    const root = container.querySelector('[data-slot="variable-input"]')
    expect(root?.getAttribute("data-state")).toBe("filled")
    expect(root?.getAttribute("data-token-count")).toBe("1")
    const tokenRow = container.querySelector('[data-slot="variable-input-tokens"]')
    expect(tokenRow?.getAttribute("data-state")).toBe("filled")
    expect(tokenRow?.className).toContain("[grid-template-rows:1fr]")
    expect(container.querySelector("li")?.className).toContain("s02-pop-in")
    expect(screen.getByRole("button", { name: "Insert variable city" }).className).toContain("max-sm:min-h-11")
    expect(screen.getByRole("button", { name: "Remove variable name" }).className).toContain("max-sm:size-11")
  })

  it("collapses the chip row when the last variable is removed", () => {
    const { container } = render(<VariableInput label="Greeting" defaultValue="Hello {{name}}" />)
    fireEvent.click(screen.getByRole("button", { name: "Remove variable name" }))
    const tokenRow = container.querySelector('[data-slot="variable-input-tokens"]')
    expect(tokenRow?.getAttribute("data-state")).toBe("empty")
    expect(tokenRow?.className).toContain("[grid-template-rows:0fr]")
    expect(container.querySelector('[data-slot="variable-input"]')?.getAttribute("data-token-count")).toBe("0")
  })

  it("pins the living example under reduced motion (jsdom stub)", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-living="static"]')).toBeTruthy()
  })
})
