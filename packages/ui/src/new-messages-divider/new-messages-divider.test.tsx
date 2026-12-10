import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { NewMessagesDivider } from "./new-messages-divider"

describe("NewMessagesDivider", () => {
  it("renders the default label as a separator", () => {
    render(<NewMessagesDivider />)
    expect(screen.getByRole("separator", { name: /new messages/i })).toBeTruthy()
    expect(screen.getByText("New messages")).toBeTruthy()
  })

  it("shows the unread count in the pill and the separator label", () => {
    render(<NewMessagesDivider count={4} />)
    expect(screen.getByText("4")).toBeTruthy()
    expect(screen.getByRole("separator", { name: /4 unread/i })).toBeTruthy()
  })

  it("caps the count at 99+ and lets children override the label", () => {
    render(<NewMessagesDivider count={140}>While you were away</NewMessagesDivider>)
    expect(screen.getByText("While you were away")).toBeTruthy()
    expect(screen.getByText("99+")).toBeTruthy()
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<NewMessagesDivider />)
    expect(container.querySelector('[data-slot="new-messages-divider"]')).toBeTruthy()
  })
})
