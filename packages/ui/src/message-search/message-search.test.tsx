import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { MessageSearch } from "./message-search"
import Example from "./examples/message-search"

const MESSAGES = [
  { id: "m1", author: "Priya", text: "Cutover is Friday", meta: "08:42" },
  { id: "m2", author: "Marcus", text: "Backfill finished in EU" },
  { id: "m3", author: "Priya", text: "Freeze merges from Thursday" },
]

describe("MessageSearch", () => {
  it("filters messages by text and author with a live count", () => {
    render(<MessageSearch messages={MESSAGES} />)
    const input = screen.getByLabelText(/search messages/i)

    expect(screen.getByText("3 MESSAGES")).toBeTruthy()
    fireEvent.change(input, { target: { value: "priya" } })
    expect(screen.getByText("2 RESULTS")).toBeTruthy()
    expect(screen.queryByRole("button", { name: /backfill/i })).toBeNull()

    fireEvent.change(input, { target: { value: "zzz-no-match" } })
    expect(screen.getByText("0 RESULTS")).toBeTruthy()
    expect(screen.getByText(/no messages match/i)).toBeTruthy()
  })

  it("clears with the clear button and with Escape", () => {
    const onQueryChange = vi.fn()
    render(<MessageSearch messages={MESSAGES} onQueryChange={onQueryChange} />)
    const input = screen.getByLabelText(/search messages/i)

    fireEvent.change(input, { target: { value: "cutover" } })
    fireEvent.click(screen.getByRole("button", { name: /clear search/i }))
    expect((input as HTMLInputElement).value).toBe("")
    expect(onQueryChange).toHaveBeenLastCalledWith("")

    fireEvent.change(input, { target: { value: "friday" } })
    fireEvent.keyDown(input, { key: "Escape" })
    expect((input as HTMLInputElement).value).toBe("")
  })

  it("reports jumps from result rows", () => {
    const onJump = vi.fn()
    render(<MessageSearch messages={MESSAGES} onJump={onJump} />)
    fireEvent.click(screen.getByRole("button", { name: /jump to message: backfill/i }))
    expect(onJump).toHaveBeenCalledWith(MESSAGES[1])
  })

  it("shows the empty label when there are no messages", () => {
    render(<MessageSearch messages={[]} emptyLabel="Nothing to search." />)
    expect(screen.getByText("Nothing to search.")).toBeTruthy()
  })

  it("gives the clear button a 44px touch target with press feedback", () => {
    const { container } = render(<MessageSearch messages={MESSAGES} defaultQuery="priya" />)
    const clear = container.querySelector('[data-slot="message-search-clear"]')
    expect(clear?.className).toContain("size-11")
    expect(clear?.className).toContain("active:scale-[0.98]")
  })

  it("gives result rows press feedback and drops reduced-motion transforms", () => {
    const { container } = render(<MessageSearch messages={MESSAGES} />)
    const row = container.querySelector('[data-slot="message-search-result"]')
    expect(row?.className).toContain("active:scale-[0.99]")
    expect(row?.className).toContain("motion-reduce:active:scale-100")
    expect(row?.className).toContain("min-h-11")
  })

  it("pops the count badge when the result count changes", () => {
    const { container } = render(<MessageSearch messages={MESSAGES} />)
    const badge = container.querySelector('[data-slot="badge"]')
    expect(badge?.textContent).toContain("3 MESSAGES")
    expect(badge?.className).toContain("s02-check-pop")
  })

  it("stages the no-results notice in instead of snapping it", () => {
    render(<MessageSearch messages={MESSAGES} defaultQuery="zzz-no-match" />)
    const notice = screen.getByText(/no messages match/i)
    expect(notice.className).toContain("s02-overlay-in")
    expect(screen.getByText("0 RESULTS")).toBeTruthy()
  })
})

describe("MessageSearchExample", () => {
  it("starts unfiltered and hands over on first pointer interaction", () => {
    const { container } = render(<Example />)
    const host = container.firstElementChild as HTMLElement
    expect(screen.getByText("4 MESSAGES")).toBeTruthy()
    expect(host.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(host)
    expect(host.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
