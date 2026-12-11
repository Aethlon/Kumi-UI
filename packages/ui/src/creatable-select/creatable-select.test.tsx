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

  it("animates the listbox surface and gives rows and the input 44px targets", () => {
    const { container } = render(<CreatableSelect label="Team" options={OPTIONS} defaultValue="design" />)
    const input = screen.getByLabelText("Team") as HTMLInputElement
    expect(input.className).toContain("min-h-11")
    fireEvent.focus(input)
    const listbox = screen.getByRole("listbox")
    expect(listbox.getAttribute("data-open")).toBe("true")
    expect(listbox.className).toContain("s02-menu-in")
    expect(listbox.className).toContain("motion-reduce:animate-none")
    expect(listbox.className).toContain("max-w-[calc(100vw-1.5rem)]")
    fireEvent.change(input, { target: { value: "" } })
    const option = screen.getByRole("option", { name: "Product" })
    expect(option.className).toContain("min-h-11")
    expect(option.className).toContain("active:scale-[0.98]")
    expect(container.innerHTML).toContain("rotate-180")
    const message = container.querySelector('[data-slot="creatable-select-message"]') as HTMLElement
    expect(message.getAttribute("data-open")).toBe("true")
    expect(message.innerHTML).toContain("bg-rx-emerald")
    expect(message.textContent).toContain("DESIGN")
  })
})
