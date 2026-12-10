import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/approval-request-card"

describe("approval-request-card", () => {
  it("renders the requester and the composed approval prompt", () => {
    render(<Example />)
    expect(screen.getByText("Maya Chen")).toBeTruthy()
    expect(screen.getByText("Deploy to production?")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Approve" })).toBeTruthy()
  })

  it("approving resolves the card and reports the decision", async () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Approve" }))
    expect(screen.getByText(/Approved by Maya Chen/)).toBeTruthy()
    expect(await screen.findByRole("button", { name: /Undo/ })).toBeTruthy()
  })

  it("denying resolves the card and reports the decision", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Deny" }))
    expect(screen.getByText(/Denied by Maya Chen/)).toBeTruthy()
  })
})
