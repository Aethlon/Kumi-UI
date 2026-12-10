import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PromptHistory } from "./prompt-history"
import Example from "./examples/prompt-history"

const ITEMS = [
  { id: "1", text: "Summarize the relay logs", time: "09:12" },
  { id: "2", text: "Draft a handoff note", time: "08:47" },
]

describe("prompt-history", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Example />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })

  it("opens the history popover, filters by query and picks an entry", async () => {
    const onSelect = vi.fn()
    render(<PromptHistory items={ITEMS} onSelect={onSelect} />)
    const trigger = screen.getByRole("button", { name: "Prompt history" })
    expect(trigger.getAttribute("aria-expanded")).toBe("false")

    fireEvent.click(trigger)
    const input = await screen.findByPlaceholderText("Search prompt history…")
    expect(trigger.getAttribute("aria-expanded")).toBe("true")
    expect(screen.getByText("Draft a handoff note")).toBeTruthy()

    fireEvent.change(input, { target: { value: "relay" } })
    expect(screen.queryByText("Draft a handoff note")).toBeNull()

    fireEvent.click(screen.getByText("Summarize the relay logs"))
    expect(onSelect).toHaveBeenCalledWith("Summarize the relay logs")
  })

  it("shows the empty state when there is no history", async () => {
    render(<PromptHistory items={[]} emptyText="Nothing saved yet." />)
    fireEvent.click(screen.getByRole("button", { name: "Prompt history" }))
    expect(await screen.findByText("Nothing saved yet.")).toBeTruthy()
  })
})
