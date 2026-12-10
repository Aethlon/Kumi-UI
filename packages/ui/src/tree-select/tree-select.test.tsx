import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { TreeSelect } from "./tree-select"

const OPTIONS = [
  {
    value: "fruit",
    label: "Fruit",
    children: [
      { value: "apple", label: "Apple" },
      {
        value: "citrus",
        label: "Citrus",
        children: [{ value: "lemon", label: "Lemon" }],
      },
    ],
  },
]

afterEach(cleanup)

describe("TreeSelect", () => {
  it("renders indented options with aria-level by depth", () => {
    render(<TreeSelect label="Category" options={OPTIONS} />)
    const input = screen.getByLabelText("Category")
    fireEvent.focus(input)
    const lemon = screen.getByRole("option", { name: "Lemon" })
    expect(lemon.getAttribute("aria-level")).toBe("3")
    expect((lemon as HTMLElement).style.paddingLeft).toBe("3rem")
    expect(screen.getByRole("option", { name: "Fruit" }).getAttribute("aria-level")).toBe("1")
  })

  it("selects a nested option by click", () => {
    const onValueChange = vi.fn()
    render(<TreeSelect label="Category" options={OPTIONS} onValueChange={onValueChange} />)
    fireEvent.focus(screen.getByLabelText("Category"))
    fireEvent.click(screen.getByRole("option", { name: "Lemon" }))
    expect(onValueChange).toHaveBeenCalledWith("lemon")
  })

  it("selects with ArrowDown and Enter", () => {
    const onValueChange = vi.fn()
    render(<TreeSelect label="Category" options={OPTIONS} onValueChange={onValueChange} />)
    const input = screen.getByLabelText("Category")
    fireEvent.focus(input)
    fireEvent.keyDown(input, { key: "ArrowDown" })
    fireEvent.keyDown(input, { key: "Enter" })
    expect(onValueChange).toHaveBeenCalledWith("apple")
  })
})
