import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/approval-history"

describe("approval-history", () => {
  it("renders the example decisions", () => {
    render(<Example />)
    expect(screen.getByText("Deploy RELAY-0420")).toBeTruthy()
    expect(screen.getAllByText("APPROVED").length).toBeGreaterThan(0)
  })

  it("filters down to denied decisions only", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Denied" }))
    expect(screen.getByText("Write settings.json")).toBeTruthy()
    expect(screen.queryByText("Deploy RELAY-0420")).toBeNull()
  })

  it("selecting a decision reports it", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Deploy RELAY-0420/ }))
    expect(screen.getByText(/Selected: Deploy RELAY-0420/)).toBeTruthy()
  })
})
