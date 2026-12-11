import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { MultiSelectField, multiSelectFieldVariants } from "./multi-select-field"

describe("MultiSelectField", () => {
  it("renders selected values as removable chips", () => {
    const onValueChange = vi.fn()
    render(
      <MultiSelectField
        label="Project tags"
        defaultValue={["design", "ai"]}
        onValueChange={onValueChange}
      />,
    )
    expect(screen.getByText("Design")).toBeTruthy()
    expect(screen.getByText("AI")).toBeTruthy()
    expect(screen.getByText(/2 SELECTED/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Remove Design" }))
    expect(onValueChange).toHaveBeenCalledWith(["ai"])
  })

  it("clears all selections", () => {
    const onValueChange = vi.fn()
    render(
      <MultiSelectField
        label="Project tags"
        defaultValue={["design", "ai"]}
        onValueChange={onValueChange}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Clear all" }))
    expect(onValueChange).toHaveBeenCalledWith([])
  })

  it("gives the trigger a 44px touch target and pops the count readout", () => {
    render(
      <MultiSelectField
        label="Project tags"
        defaultValue={["design", "ai"]}
      />,
    )
    const trigger = screen.getByRole("button", { name: /Project tags: 2 selected/ })
    expect(trigger.className).toContain("min-h-11")
    expect(trigger.className).toContain("active:scale-[0.98]")
    const readout = screen.getByText(/2 SELECTED/).closest('[data-slot="multi-select-field-readout"]') as HTMLElement
    expect(readout).toBeTruthy()
    expect(readout.getAttribute("data-count")).toBe("2")
    expect(readout.className).toContain("s02-pop-in")
  })

  it("shows the placeholder trigger when empty and exposes variants", () => {
    render(<MultiSelectField label="Project tags" placeholder="Pick tags" />)
    expect(screen.getByRole("button", { name: /Pick tags/ })).toBeTruthy()
    expect(multiSelectFieldVariants({ size: "sm" })).toContain("gap-1")
  })
})
