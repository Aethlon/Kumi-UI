import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { QuickReplies } from "./quick-replies"
import { quickRepliesVariants } from "./quick-replies.variants"
import Example from "./examples/quick-replies"

describe("QuickReplies", () => {
  it("renders string replies as chips and sends the normalized reply", () => {
    const onSelect = vi.fn()
    render(<QuickReplies replies={["Yes, ship it", "Show the diff"]} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: "Yes, ship it" }))
    expect(onSelect).toHaveBeenCalledWith({ id: "Yes, ship it", label: "Yes, ship it" })
  })

  it("sends object replies with their id and marks the selection", () => {
    const onSelect = vi.fn()
    render(
      <QuickReplies
        replies={[
          { id: "explain", label: "Explain more" },
          { id: "later", label: "Later", disabled: true },
        ]}
        onSelect={onSelect}
      />
    )
    const explain = screen.getByRole("button", { name: "Explain more" })
    fireEvent.click(explain)
    expect(onSelect).toHaveBeenCalledWith({ id: "explain", label: "Explain more" })
    expect(explain.getAttribute("data-selected")).toBe("true")
    expect(explain.getAttribute("aria-pressed")).toBe("true")
    expect((screen.getByRole("button", { name: "Later" }) as HTMLButtonElement).disabled).toBe(true)
  })

  it("blocks selection while disabled", () => {
    const onSelect = vi.fn()
    render(<QuickReplies replies={["Yes"]} disabled onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: "Yes" }))
    expect(onSelect).not.toHaveBeenCalled()
  })

  it("scroll layout keeps one row instead of wrapping", () => {
    expect(quickRepliesVariants({ layout: "scroll" })).toContain("overflow-x-auto")
    expect(quickRepliesVariants({ layout: "wrap" })).toContain("flex-wrap")
    expect(quickRepliesVariants({ size: "sm" })).not.toContain("font-bold")
  })

  it("chips are 44px touch targets with press polish and a brand selected edge", () => {
    render(<QuickReplies replies={["Yes, ship it", "Show the diff"]} />)
    const chip = screen.getByRole("button", { name: "Yes, ship it" })
    expect(chip.className).toContain("min-h-11")
    expect(chip.className).toContain("active:scale-[0.98]")
    fireEvent.click(chip)
    expect(chip.className).toContain("border-brand/60")
    expect(chip.getAttribute("data-selected")).toBe("true")
  })

  it("example appends the chosen reply to the transcript", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Show the diff" }))
    expect(screen.getByText("You: Show the diff")).toBeTruthy()
  })

  it("example autoplay is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]") as Element
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
