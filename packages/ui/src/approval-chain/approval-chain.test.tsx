import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/approval-chain"

describe("approval-chain", () => {
  it("renders the example chain with one approver waiting", () => {
    render(<Example />)
    expect(screen.getByText("Waiting on Jonas Park")).toBeTruthy()
    expect(screen.getByText("APPROVED")).toBeTruthy()
  })

  it("approving advances the chain to the next approver", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Approve as Jonas Park" }))
    expect(screen.getByText("Waiting on Priya Nair")).toBeTruthy()
    expect(screen.getAllByText("APPROVED").length).toBe(2)
  })

  it("denying blocks the chain", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Deny as Jonas Park" }))
    expect(screen.getByText(/Chain blocked/)).toBeTruthy()
    expect(screen.getByText("DENIED")).toBeTruthy()
  })
})
