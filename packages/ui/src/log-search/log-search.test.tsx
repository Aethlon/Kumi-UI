import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { LogSearch } from "./log-search"
import { logSearchVariants } from "./log-search.variants"
import Example from "./examples/log-search"

describe("LogSearch", () => {
  it("reports changes and navigates matches", () => {
    const onValueChange = vi.fn()
    const onNext = vi.fn()
    const onPrev = vi.fn()
    render(
      <LogSearch value="" onValueChange={onValueChange} matchCount={4} currentMatch={2} onNext={onNext} onPrev={onPrev} />,
    )
    expect(screen.getByText("2 / 4")).toBeTruthy()
    const input = screen.getByLabelText("Search logs")
    fireEvent.change(input, { target: { value: "retry" } })
    expect(onValueChange).toHaveBeenCalledWith("retry")
    fireEvent.keyDown(input, { key: "Enter" })
    expect(onNext).toHaveBeenCalledTimes(1)
    fireEvent.keyDown(input, { key: "Enter", shiftKey: true })
    expect(onPrev).toHaveBeenCalledTimes(1)
    fireEvent.click(screen.getByRole("button", { name: "Next match" }))
    expect(onNext).toHaveBeenCalledTimes(2)
  })

  it("clears on Escape and disables nav with no matches", () => {
    const onValueChange = vi.fn()
    render(<LogSearch value="retry" onValueChange={onValueChange} matchCount={0} />)
    const input = screen.getByLabelText("Search logs")
    fireEvent.keyDown(input, { key: "Escape" })
    expect(onValueChange).toHaveBeenCalledWith("")
    expect(screen.getByRole("button", { name: "Next match" })).toHaveProperty("disabled", true)
  })

  it("exposes token-only variants", () => {
    expect(logSearchVariants({ variant: "boxed" })).toContain("border-border/35")
    expect(logSearchVariants({ variant: "default" })).toContain("bg-transparent")
  })

  it("gives nav and clear controls 44px touch targets with press feedback", () => {
    render(<LogSearch value="retry" matchCount={2} currentMatch={1} />)
    const next = screen.getByRole("button", { name: "Next match" })
    expect(next.className).toContain("size-11")
    expect(next.className).toContain("active:scale-[0.94]")
    const clear = screen.getByRole("button", { name: "Clear search" })
    expect(clear.className).toContain("size-11")
    const input = screen.getByLabelText("Search logs")
    expect(input.className).toContain("min-h-11")
    const count = document.querySelector('[data-slot="log-search-count"]')
    expect(count?.className).toContain("s02-pop-in")
  })
})

describe("LogSearchExample", () => {
  it("counts matches in the sample lines", () => {
    render(<Example />)
    fireEvent.change(screen.getByLabelText("Search logs"), { target: { value: "retry" } })
    expect(screen.getByText("1 / 2")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Next match" }))
    expect(screen.getByText(/Match 2/)).toBeTruthy()
  })

  it("stays static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
