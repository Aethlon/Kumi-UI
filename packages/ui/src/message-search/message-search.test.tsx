import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { MessageSearch } from "./message-search"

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
})
