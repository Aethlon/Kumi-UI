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
    expect(container.querySelector('[data-status="open"]')).toBeTruthy()
    expect(container.querySelector('[aria-live="polite"]')).toBeTruthy()
  })

  it("calls onOpen with the PR number when the header is clicked", () => {
    const onOpen = vi.fn()
    render(<PrCard number={248} title="feat: x" onOpen={onOpen} />)
    fireEvent.click(screen.getByRole("button", { name: /feat: x/ }))
    expect(onOpen).toHaveBeenCalledWith(248)
  })

  it("keeps a touch-sized header action and staggers the stat chips", () => {
    const { container } = render(
      <PrCard number={248} title="feat: x" onOpen={() => {}} additions={1} deletions={2} />,
    )
    const button = screen.getByRole("button", { name: /feat: x/ })
    expect(button.className).toContain("min-h-11")
    expect(button.className).toContain("motion-safe:active:scale-[0.995]")
    expect(container.querySelector(".s02-list-in")).toBeTruthy()
  })

  it("animates the checks percentage when the reading changes", () => {
    const { container, rerender } = render(
      <PrCard number={1} title="x" checks={{ passed: 1, total: 2 }} />,
    )
    expect(screen.getByText("50%")).toBeTruthy()
    rerender(<PrCard number={1} title="x" checks={{ passed: 2, total: 2 }} />)
    expect(screen.getByText("100%")).toBeTruthy()
    const pct = container.querySelector('[aria-live="polite"] .tabular-nums span') as HTMLElement
    expect(pct.className).toContain("[animation:s02-item-in_240ms_var(--ease-snappy)_both]")
  })
})
