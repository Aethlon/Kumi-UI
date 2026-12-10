import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import Example from "./examples/emoji-picker"
import { EmojiPicker } from "./emoji-picker"

afterEach(cleanup)

const Story = () => <Example />

describe("emoji-picker", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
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

  it("opens a staged popover, filters by search and picks an emoji", () => {
    const onSelect = vi.fn()
    render(<EmojiPicker onSelect={onSelect} />)
    const trigger = screen.getByRole("button", { name: "Emoji" })
    expect(trigger.className).toContain("min-h-11")
    expect(trigger.className).toContain("active:scale-[0.98]")
    fireEvent.click(trigger)
    const search = screen.getByLabelText("Search emoji")
    expect(search).toBeTruthy()
    const grid = screen.getByRole("group", { name: "Emoji" })
    expect(grid.className).toContain("s02-list-in")
    expect(grid.className).toContain("overscroll-contain")
    fireEvent.change(search, { target: { value: "rocket" } })
    const rocket = screen.getByRole("button", { name: "rocket" })
    expect(rocket.className).toContain("size-11")
    expect(rocket.className).toContain("active:scale-[0.98]")
    fireEvent.click(rocket)
    expect(onSelect).toHaveBeenCalledTimes(1)
  })

  it("announces the visible emoji count and shows the empty state", () => {
    render(<EmojiPicker />)
    fireEvent.click(screen.getByRole("button", { name: "Emoji" }))
    expect(screen.getByText(/emoji available/)).toBeTruthy()
    fireEvent.change(screen.getByLabelText("Search emoji"), { target: { value: "no-such-emoji" } })
    expect(screen.getByText("No emoji match.")).toBeTruthy()
  })

  it("living example marks its autoplay state and hands over on interaction", () => {
    render(<Story />)
    const root = document.querySelector("[data-autoplay]") as HTMLElement
    expect(root.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(root)
    expect(root.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
