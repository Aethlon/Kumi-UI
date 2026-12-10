import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { DrawerNav } from "./drawer-nav"
import type { DrawerNavGroup } from "./drawer-nav.types"

const groups: DrawerNavGroup[] = [
  {
    id: "workspace",
    label: "Workspace",
    links: [
      { id: "home", label: "Home", href: "/" },
      { id: "inbox", label: "Inbox", href: "/inbox", badge: 3 },
    ],
  },
  {
    id: "library",
    label: "Library",
    badge: 2,
    links: [{ id: "files", label: "Files", href: "/files" }],
  },
]

describe("DrawerNav", () => {
  it("renders a labelled landmark, header and footer with the first group open", () => {
    render(
      <DrawerNav
        title="Acme"
        footer={<span>Signed in as Maya</span>}
        groups={groups}
      />,
    )
    expect(screen.getByRole("navigation", { name: "Drawer" })).toBeTruthy()
    expect(screen.getByText("Acme")).toBeTruthy()
    expect(screen.getByText("Signed in as Maya")).toBeTruthy()
    expect(screen.getByRole("link", { name: /Home/ }).getAttribute("href")).toBe("/")
    // Second group starts collapsed, so its links are not mounted.
    expect(screen.queryByRole("link", { name: "Files" })).toBeNull()
  })

  it("expands a collapsed group from its trigger", () => {
    render(<DrawerNav groups={groups} />)
    fireEvent.click(screen.getByRole("button", { name: /Library/ }))
    expect(screen.getByRole("link", { name: "Files" })).toBeTruthy()
  })

  it("moves aria-current to the clicked link", () => {
    const onActiveChange = vi.fn()
    render(<DrawerNav groups={groups} onActiveChange={onActiveChange} />)
    expect(screen.getByRole("link", { name: /Home/ }).getAttribute("aria-current")).toBe("page")
    fireEvent.click(screen.getByRole("link", { name: /Inbox/ }))
    expect(onActiveChange).toHaveBeenCalledWith("inbox")
    expect(screen.getByRole("link", { name: /Inbox/ }).getAttribute("aria-current")).toBe("page")
    expect(screen.getByRole("link", { name: /Home/ }).getAttribute("aria-current")).toBeNull()
  })

  it("falls back to a flat item list", () => {
    render(<DrawerNav items={groups[0].links} />)
    expect(screen.getByRole("link", { name: /Home/ })).toBeTruthy()
    expect(screen.queryByText("Workspace")).toBeNull()
  })
})
