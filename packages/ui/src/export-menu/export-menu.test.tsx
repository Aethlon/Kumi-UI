import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ExportMenu } from "./export-menu"
import { exportMenuVariants } from "./export-menu.variants"
import Example from "./examples/export-menu"

describe("ExportMenu", () => {
  it("opens formats and reports selection", () => {
    const onSelect = vi.fn()
    render(<ExportMenu onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: "Open export menu" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Export as CSV/ }))
    expect(onSelect).toHaveBeenCalledWith("csv", expect.objectContaining({ label: "Export as CSV" }))
  })

  it("disables the trigger when there are no formats", () => {
    render(<ExportMenu items={[]} />)
    expect((screen.getByRole("button", { name: "Open export menu" }) as HTMLButtonElement).disabled).toBe(true)
  })

  it("supports the panel variant", () => {
    render(<ExportMenu variant="panel" />)
    expect(exportMenuVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("example readout follows selection", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Open export menu" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Export as PDF/ }))
    expect(screen.getByText("FORMAT / PDF")).toBeTruthy()
  })
})
