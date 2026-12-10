import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { DiffStatBar } from "./diff-stat-bar"

describe("DiffStatBar", () => {
  it("renders proportional segments, counts and an accessible label", () => {
    const { container } = render(<DiffStatBar additions={75} deletions={25} filesChanged={4} />)
    expect(screen.getByRole("img", { name: /\+75 additions, −25 deletions, 4 files changed/ })).toBeTruthy()
    expect(screen.getByText("+75")).toBeTruthy()
    expect(screen.getByText("−25")).toBeTruthy()
    expect(screen.getByText("4 files")).toBeTruthy()
    const add = container.querySelector('[data-part="additions"]') as HTMLElement
    const del = container.querySelector('[data-part="deletions"]') as HTMLElement
    expect(add.style.width).toBe("75%")
    expect(del.style.width).toBe("25%")
  })

  it("handles zero changes without dividing by zero", () => {
    render(<DiffStatBar additions={0} deletions={0} />)
    expect(screen.getByText("+0")).toBeTruthy()
    expect(screen.getByRole("img", { name: /\+0 additions/ })).toBeTruthy()
  })

  it("can hide counts", () => {
    render(<DiffStatBar additions={10} deletions={2} showCounts={false} />)
    expect(screen.queryByText("+10")).toBeNull()
  })
})
