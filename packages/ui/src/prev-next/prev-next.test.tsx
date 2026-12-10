import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PrevNext } from "./prev-next"

describe("PrevNext", () => {
  it("fires onPrev and onNext for button sides", () => {
    const onPrev = vi.fn()
    const onNext = vi.fn()
    render(
      <PrevNext
        prev={{ label: "Telemetry" }}
        next={{ label: "Sessions" }}
        onPrev={onPrev}
        onNext={onNext}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: /go to previous/i }))
    fireEvent.click(screen.getByRole("button", { name: /go to next/i }))
    expect(onPrev).toHaveBeenCalledTimes(1)
    expect(onNext).toHaveBeenCalledTimes(1)
  })

  it("renders anchors for href sides and disables disabled sides", () => {
    render(
      <PrevNext
        prev={{ label: "Overview", href: "#/overview", disabled: true }}
        next={{ label: "Telemetry", href: "#/telemetry" }}
      />,
    )
    // Base UI Button renders href sides as anchors with role="button"
    // (the same pattern PaginationLink uses); assert the href instead.
    const next = screen.getByRole("button", { name: /go to next/i })
    expect(next).toHaveAttribute("href", "#/telemetry")
    const prev = screen.getByRole("button", { name: /go to previous/i })
    expect(prev).toHaveAttribute("aria-disabled", "true")
  })

  it("omits missing sides while keeping alignment spacers", () => {
    const { container } = render(<PrevNext next={{ label: "Start" }} />)
    expect(screen.queryByRole("button", { name: /go to previous/i })).toBeNull()
    expect(screen.getByRole("button", { name: /go to next/i })).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="prev-next"] > span')).toHaveLength(1)
  })
})
