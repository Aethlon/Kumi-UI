import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { FileChangeCard } from "./file-change-card"

describe("FileChangeCard", () => {
  it("renders basename, status badge and +N/−N badges", () => {
    const { container } = render(
      <FileChangeCard path="packages/ui/src/theme.ts" status="modified" additions={12} deletions={3} language="TypeScript" />,
    )
    expect(screen.getByText("theme.ts")).toBeTruthy()
    expect(screen.getByText("modified")).toBeTruthy()
    expect(screen.getByText("+12")).toBeTruthy()
    expect(screen.getByText("−3")).toBeTruthy()
    expect(screen.getByText("modified").className).toContain("text-rx-sky")
    expect(screen.getByText(/TypeScript/)).toBeTruthy()
    expect(container.querySelector('[data-slot="file-change-card"]')).toBeTruthy()
  })

  it("acts as a selectable button when onSelect is provided", () => {
    const onSelect = vi.fn()
    render(<FileChangeCard path="src/a.ts" additions={1} deletions={0} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /a\.ts/ }))
    expect(onSelect).toHaveBeenCalledWith("src/a.ts")
  })

  it("animates count changes and exposes the selected state", () => {
    const { container, rerender } = render(
      <FileChangeCard path="src/a.ts" additions={1} deletions={0} selected onSelect={() => undefined} />,
    )
    const card = screen.getByRole("button", { name: /a\.ts/ })
    expect(card.getAttribute("aria-pressed")).toBe("true")
    expect(card.getAttribute("data-selected")).toBe("true")
    expect(card.className).toContain("active:scale-[0.99]")
    expect(card.className).toContain("motion-reduce:transition-none")
    expect(container.querySelectorAll("span.s02-check-pop")).toHaveLength(2)

    rerender(<FileChangeCard path="src/a.ts" additions={7} deletions={2} selected onSelect={() => undefined} />)
    expect(screen.getByText("+7")).toBeTruthy()
    expect(screen.getByText("−2")).toBeTruthy()
  })
})
