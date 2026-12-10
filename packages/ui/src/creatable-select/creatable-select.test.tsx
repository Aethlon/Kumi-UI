import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { CreatableSelect } from "./creatable-select"

const OPTIONS = [
  { value: "design", label: "Design" },
  { value: "product", label: "Product" },
]

afterEach(cleanup)

describe("CreatableSelect", () => {
  it("renders the label and current selection", () => {
    render(<CreatableSelect label="Team" options={OPTIONS} defaultValue="design" />)
    expect(screen.getByLabelText("Team")).toBeTruthy()
    expect((screen.getByLabelText("Team") as HTMLInputElement).value).toBe("Design")
  })

  it("selects an option by click and fires onValueChange", () => {
    const onValueChange = vi.fn()
    render(<CreatableSelect label="Team" options={OPTIONS} onValueChange={onValueChange} />)
    const input = screen.getByLabelText("Team")
    fireEvent.focus(input)
    fireEvent.click(screen.getByRole("option", { name: "Product" }))
    expect(onValueChange).toHaveBeenCalledWith("product")
  })

  it("creates a new option on Enter and fires onCreate", () => {
    const onValueChange = vi.fn()
    const onCreate = vi.fn()
    render(<CreatableSelect label="Team" options={OPTIONS} onValueChange={onValueChange} onCreate={onCreate} />)
    const input = screen.getByLabelText("Team")
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: "Research" } })
    expect(screen.getByRole("option", { name: /Create "Research"/ })).toBeTruthy()
    fireEvent.keyDown(input, { key: "Enter" })
    expect(onCreate).toHaveBeenCalledWith("Research")
    expect(onValueChange).toHaveBeenCalledWith("Research")
  })

  it("moves highlight with ArrowDown and chooses with Enter", () => {
    const onValueChange = vi.fn()
    render(<CreatableSelect label="Team" options={OPTIONS} onValueChange={onValueChange} />)
    const input = screen.getByLabelText("Team")
    fireEvent.focus(input)
    fireEvent.keyDown(input, { key: "ArrowDown" })
    fireEvent.keyDown(input, { key: "Enter" })
    expect(onValueChange).toHaveBeenCalledWith("product")
  })
})
