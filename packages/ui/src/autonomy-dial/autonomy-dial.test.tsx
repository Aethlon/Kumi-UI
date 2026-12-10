import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AutonomyDial } from "./autonomy-dial"

describe("autonomy-dial", () => {
  it("renders a radiogroup with the middle stop selected by default", () => {
    const { container } = render(<AutonomyDial />)
    const group = screen.getByRole("radiogroup", { name: "Autonomy level" })
    expect(group).toBeTruthy()
    const radios = screen.getAllByRole("radio")
    expect(radios).toHaveLength(3)
    expect(radios[1].getAttribute("aria-checked")).toBe("true")
    expect(container.querySelector('[data-slot="autonomy-dial"]')?.getAttribute("data-value")).toBe("balanced")
    expect(screen.getByText("STOP 2/3")).toBeTruthy()
  })

  it("moves the selection with arrow keys and Home/End", () => {
    render(<AutonomyDial />)
    const radios = screen.getAllByRole("radio")
    radios[1].focus()

    fireEvent.keyDown(radios[1], { key: "ArrowRight" })
    expect(screen.getAllByRole("radio")[2].getAttribute("aria-checked")).toBe("true")

    fireEvent.keyDown(screen.getAllByRole("radio")[2], { key: "Home" })
    expect(screen.getAllByRole("radio")[0].getAttribute("aria-checked")).toBe("true")

    fireEvent.keyDown(screen.getAllByRole("radio")[0], { key: "End" })
    expect(screen.getAllByRole("radio")[2].getAttribute("aria-checked")).toBe("true")
  })

  it("reports clicks with the stop id and index", () => {
    const onValueChange = vi.fn()
    render(<AutonomyDial onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("radio", { name: "Hands-off" }))
    expect(onValueChange).toHaveBeenCalledWith("hands-off", 2)
    expect(screen.getByRole("radio", { name: "Hands-off" }).getAttribute("data-active")).toBe("true")
  })

  it("respects a controlled value", () => {
    render(<AutonomyDial value="careful" />)
    expect(screen.getByRole("radio", { name: "Careful" }).getAttribute("aria-checked")).toBe("true")
  })
})
