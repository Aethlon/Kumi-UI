/* Smoke test over the canonical example plus selection and filter state
   assertions (never animation timing). */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ConversationList } from "./conversation-list"
import Example from "./examples/conversation-list"

const Story = () => <Example />

const CONVERSATIONS = [
  { id: "runs", title: "Refactor settings page", preview: "Type checking passed", time: "08:41", unread: 2 },
  { id: "telemetry", title: "Relay telemetry audit", preview: "RELAY-B77C missed heartbeats", time: "07:12" },
  { id: "brief", title: "Operator brief draft", preview: "Waiting for approval", time: "YDAY" },
]

describe("conversation-list", () => {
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

  it("moves the current-row state on selection and reports the id", () => {
    const onSelect = vi.fn()
    render(<ConversationList conversations={CONVERSATIONS} defaultActiveId="runs" onSelect={onSelect} />)

    const first = screen.getByRole("button", { name: /Refactor settings page/ })
    const second = screen.getByRole("button", { name: /Relay telemetry audit/ })
    expect(first.getAttribute("aria-current")).toBe("true")
    expect(first.getAttribute("data-active")).toBe("true")
    expect(second.getAttribute("aria-current")).toBeNull()

    fireEvent.click(second)
    expect(onSelect).toHaveBeenCalledWith("telemetry")
    expect(second.getAttribute("aria-current")).toBe("true")
    expect(first.getAttribute("aria-current")).toBeNull()
  })

  it("filters rows from the search field and prints the empty state", () => {
    render(<ConversationList conversations={CONVERSATIONS} />)
    const input = screen.getByPlaceholderText(/Search conversations/)

    fireEvent.change(input, { target: { value: "telemetry" } })
    expect(screen.getByRole("button", { name: /Relay telemetry audit/ })).toBeTruthy()
    expect(screen.queryByRole("button", { name: /Operator brief/ })).toBeNull()

    fireEvent.change(input, { target: { value: "zzz-no-match" } })
    expect(screen.getByText(/No conversations match/)).toBeTruthy()
  })

  it("labels the unread count for assistive tech and gives rows a 44px target", () => {
    render(<ConversationList conversations={CONVERSATIONS} />)
    const row = screen.getByRole("button", { name: /Refactor settings page/ })
    expect(row.textContent).toContain("unread")
    expect(row.className).toContain("min-h-11")
    expect(row.className).toContain("active:bg-accent")
  })
})
