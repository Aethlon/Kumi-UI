import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SlashCommandMenu } from "./slash-command-menu"
import Example from "./examples/slash-command-menu"

const COMMANDS = [
  { id: "deploy", label: "Deploy relay", description: "Ship current build", shortcut: "⌘D" },
  { id: "test", label: "Run tests", description: "Full suite" },
]

describe("slash-command-menu", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="slash-command-menu"]')).toBeTruthy()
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

  it("filters by query and selects a command", () => {
    const onSelect = vi.fn()
    render(<SlashCommandMenu commands={COMMANDS} onSelect={onSelect} />)
    const input = screen.getByPlaceholderText("Type a command…")
    fireEvent.change(input, { target: { value: "deploy" } })
    expect(screen.queryByText("Run tests")).toBeNull()
    fireEvent.click(screen.getByText("Deploy relay"))
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "deploy" }))
    expect((input as HTMLInputElement).value).toBe("")
  })

  it("stages the list and keeps press feedback with 44px items", () => {
    const { container } = render(<SlashCommandMenu commands={COMMANDS} />)
    expect(container.querySelector('[data-slot="command-group"]')?.className).toContain("s02-list-in")
    const item = screen.getByText("Deploy relay").closest('[data-slot="command-item"]')
    expect(item?.className).toContain("active:scale-[0.98]")
    expect(item?.className).toContain("max-sm:min-h-11")
    expect(item?.className).toContain("motion-reduce:transition-none")
  })

  it("living example is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    fireEvent.pointerDown(container.querySelector('[data-slot="slash-command-menu"]') as HTMLElement)
    expect(container.querySelector('[data-autoplay="handed-over"]')).toBeTruthy()
  })
})
