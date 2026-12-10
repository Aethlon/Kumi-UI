import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ArgumentInput } from "./argument-input"

afterEach(() => {
  vi.useRealTimers()
  cleanup()
})

describe("ArgumentInput", () => {
  it("edits positional values in order", () => {
    const onValueChange = vi.fn()
    const { container } = render(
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
    expect(container.querySelector('[data-slot="argument-input-count"]')?.textContent).toBe("2")
    expect(screen.getByText(/arguments/)).toBeTruthy()
    fireEvent.change(screen.getByLabelText(/Output path/), { target: { value: "out.json" } })
    expect(onValueChange).toHaveBeenCalledWith(["out.json", "json"])
    fireEvent.change(screen.getByLabelText(/Format/), { target: { value: "text" } })
    expect(onValueChange).toHaveBeenLastCalledWith(["out.json", "text"])
  })

  it("adds rows and removes them only after the eased exit", () => {
    vi.useFakeTimers()
    const onValueChange = vi.fn()
    render(<ArgumentInput label="Args" defaultValue={["one"]} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Add argument" }))
    expect(onValueChange).toHaveBeenCalledWith(["one", ""])

    fireEvent.click(screen.getByRole("button", { name: "Remove argument 1" }))
    // The row stays mounted through its exit tween; the values shift after it.
    const row = screen
      .getByRole("button", { name: "Remove argument 1" })
      .closest('[data-slot="argument-input-row"]') as HTMLElement
    expect(row.getAttribute("data-leaving")).toBe("true")
    expect(onValueChange).toHaveBeenCalledTimes(1)
    act(() => {
      vi.advanceTimersByTime(180)
    })
    expect(onValueChange).toHaveBeenLastCalledWith([""])
    expect(onValueChange).toHaveBeenCalledTimes(2)
  })

  it("pops new rows in, rolls the filled count, and keeps 44px targets", () => {
    const { container } = render(<ArgumentInput label="Args" defaultValue={["one"]} />)
    const root = container.querySelector('[data-slot="argument-input"]') as HTMLElement
    expect(root.getAttribute("data-filled-count")).toBe("1")
    expect(screen.getByLabelText(/Argument 1/).className).toContain("min-h-11")
    expect(screen.getByRole("button", { name: "Add argument" }).className).toContain("min-h-11")
    expect(screen.getByRole("button", { name: "Remove argument 1" }).className).toContain("min-w-11")

    fireEvent.click(screen.getByRole("button", { name: "Add argument" }))
    const rows = container.querySelectorAll('[data-slot="argument-input-row"]')
    expect(rows.length).toBe(2)
    expect(rows[1].className).toContain("s02-pop-in")
  })

  it("disables fields, add, and remove controls", () => {
    render(<ArgumentInput label="Args" defaultValue={["one", "two"]} disabled />)
    expect(screen.getByLabelText(/Argument 1/)).toHaveProperty("disabled", true)
    expect(screen.getByRole("button", { name: "Add argument" })).toHaveProperty("disabled", true)
    expect(screen.getByRole("button", { name: "Remove argument 1" })).toHaveProperty("disabled", true)
  })
})
