import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PrCard } from "./pr-card"

describe("PrCard", () => {
  it("renders title, number, status, checks summary and counts", () => {
    const { container } = render(
      <PrCard
        number={248}
        title="feat(diff): diff viewer pro"
        status="open"
        author="jenit"
        branch="feat/diff-viewer-pro"
        checks={{ passed: 11, total: 14, failed: 1 }}
        additions={612}
        deletions={84}
        filesChanged={9}
      />,
    )
    expect(screen.getByText("feat(diff): diff viewer pro")).toBeTruthy()
    expect(screen.getByText(/#248/)).toBeTruthy()
    expect(screen.getByText("open")).toBeTruthy()
    expect(screen.getByText(/checks 11\/14 passed/)).toBeTruthy()
    expect(screen.getByText("+612")).toBeTruthy()
    expect(screen.getByText("9 files changed")).toBeTruthy()
    expect(container.querySelector('[data-slot="pr-card"]')).toBeTruthy()
  })

  it("calls onOpen with the PR number when the header is clicked", () => {
    const onOpen = vi.fn()
    render(<PrCard number={248} title="feat: x" onOpen={onOpen} />)
    fireEvent.click(screen.getByRole("button", { name: /feat: x/ }))
    expect(onOpen).toHaveBeenCalledWith(248)
  })
})
