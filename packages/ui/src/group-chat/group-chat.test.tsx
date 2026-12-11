import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { GroupChat } from "./group-chat"
import { groupChatFallbackVariants, groupChatVariants } from "./group-chat.variants"
import Example from "./examples/group-chat"

afterEach(cleanup)

const MEMBERS = [
  { name: "Miko Tanaka", tone: "sky" as const },
  { name: "Keropunk", tone: "emerald" as const },
  { name: "Yuki Oni", tone: "rose" as const },
  { name: "Ada Lovelace", tone: "amber" as const },
  { name: "Grace Hopper", tone: "violet" as const },
]

describe("GroupChat", () => {
  it("renders name, meta line and member stack with overflow", () => {
    const { container } = render(
      <GroupChat name="Design crit" topic="Daily critiques" members={MEMBERS} memberCount={48} onlineCount={12} unreadCount={3} />,
    )
    const root = container.querySelector('[data-slot="group-chat"]')
    expect(root?.getAttribute("aria-label")).toContain("Design crit")
    expect(root?.getAttribute("aria-label")).toContain("48 members")
    expect(screen.getByText("Design crit")).toBeTruthy()
    expect(screen.getByText(/48 members · 12 online · 3 unread/)).toBeTruthy()
    expect(container.querySelector('[data-slot="group-chat-overflow"]')?.textContent).toContain("+44")
    expect(container.querySelectorAll('[data-slot="group-chat-member"]')).toHaveLength(4)
  })

  it("hides the unread badge at zero", () => {
    const { container } = render(<GroupChat name="General" members={MEMBERS.slice(0, 2)} unreadCount={0} />)
    expect(container.querySelector('[data-slot="badge"]')).toBeNull()
  })

  it("wires members and settings actions", () => {
    const onMembers = vi.fn()
    const onSettings = vi.fn()
    render(<GroupChat name="Design crit" onMembers={onMembers} onSettings={onSettings} />)
    fireEvent.click(screen.getByRole("button", { name: "View members of Design crit" }))
    fireEvent.click(screen.getByRole("button", { name: "Settings for Design crit" }))
    expect(onMembers).toHaveBeenCalledTimes(1)
    expect(onSettings).toHaveBeenCalledTimes(1)
  })

  it("exposes token-only variants", () => {
    expect(groupChatVariants({ variant: "plain" })).toContain("bg-transparent")
    expect(groupChatFallbackVariants({ tone: "violet" })).toContain("bg-rx-violet/15")
  })
})

describe("GroupChatExample", () => {
  it("shows the starting unread count and wires header actions", () => {
    render(<Example />)
    expect(screen.getByText(/No actions yet - 3 unread/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "View members of Design crit" }))
    expect(screen.getByText(/Members opened/)).toBeTruthy()
  })

  it("restages the unread badge when the count changes and sizes icon actions for touch", () => {
    const { container, rerender } = render(
      <GroupChat name="Design crit" members={MEMBERS.slice(0, 2)} unreadCount={3} onMembers={() => undefined} />,
    )
    const badge = () => container.querySelector('[data-slot="badge"]')
    expect(badge()?.textContent).toBe("3")
    expect(badge()?.className).toContain("s02-pop-in")

    rerender(<GroupChat name="Design crit" members={MEMBERS.slice(0, 2)} unreadCount={7} onMembers={() => undefined} />)
    expect(badge()?.textContent).toBe("7")
    expect(screen.getByText(/7 unread/)).toBeTruthy()

    const membersButton = screen.getByRole("button", { name: "View members of Design crit" })
    expect(membersButton.className).toContain("size-11")
  })
})
