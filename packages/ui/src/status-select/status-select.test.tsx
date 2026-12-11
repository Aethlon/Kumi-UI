import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { StatusSelect } from "./status-select"
import Example from "./examples/status-select"

describe("StatusSelect", () => {
  it("renders the selected readout", () => {
    render(<StatusSelect label="Status" defaultValue="running" />)
    expect(screen.getByRole("combobox", { name: "Status" })).toBeTruthy()
    expect(screen.getByText(/RUNNING/)).toBeTruthy()
  })

  it("selects an option and reports its value", async () => {
    const onValueChange = vi.fn()
    render(<StatusSelect label="Status" onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("combobox", { name: "Status" }))
    const option = await screen.findByRole("option", { name: /Done/ })
    fireEvent.pointerDown(option)
    fireEvent.pointerUp(option)
    fireEvent.click(option)
    expect(onValueChange).toHaveBeenCalledWith("done")
  })

  it("shows the placeholder when nothing is selected", () => {
    render(<StatusSelect label="Status" placeholder="Pick one" />)
    expect(screen.getByText("Pick one")).toBeTruthy()
  })

  it("colors the trigger dot by tone alongside the printed readout", () => {
    const { container } = render(<StatusSelect label="Status" defaultValue="running" />)
    const root = container.querySelector('[data-slot="status-select"]') as HTMLElement
    expect(root.getAttribute("data-value")).toBe("running")
    const dot = container.querySelector('[data-slot="status-select-dot"]') as HTMLElement
    expect(dot.getAttribute("data-tone")).toBe("emerald")
    expect(dot.className).toContain("bg-rx-emerald")
    expect(dot.className).toContain("transition-[background-color,transform]")
    const readout = container.querySelector('[data-slot="status-select-readout"]') as HTMLElement
    expect(readout.getAttribute("data-status")).toBe("running")
    expect(readout.textContent).toContain("RUNNING")
  })

  it("renders the living example with an autoplay state", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-autoplay]")).toBeTruthy()
  })
})
