import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { MentionBadge } from "./mention-badge"

describe("MentionBadge", () => {
  it("renders count with a full accessible label", () => {
    render(<MentionBadge count={3} />)
    expect(screen.getByText("3")).toBeTruthy()
    expect(screen.getByLabelText("3 mentions")).toBeTruthy()
  })
  it("renders label text without a count", () => {
    render(<MentionBadge>Mentioned</MentionBadge>)
    expect(screen.getByText("Mentioned")).toBeTruthy()
  })
  it("uses singular label for one mention", () => {
    render(<MentionBadge count={1} />)
    expect(screen.getByLabelText("1 mention")).toBeTruthy()
  })
})
