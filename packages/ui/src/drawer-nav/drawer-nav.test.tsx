import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { DrawerNav } from "./drawer-nav"
import type { DrawerNavGroup } from "./drawer-nav.types"
import Example from "./examples/drawer-nav"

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


/* jsdom reports prefers-reduced-motion: reduce by default (tests/setup.ts);
   this lets a living-example test observe the motion-allowed loop without
   touching wall-clock timers. */
function motionEnabled() {
  return vi.spyOn(window, "matchMedia").mockImplementation(
    (query: string) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(() => false),
      }) as unknown as MediaQueryList,
  )
}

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

  it("exposes the active id on the root as it changes", () => {
    const { container } = render(<DrawerNav groups={groups} />)
    const root = container.querySelector('[data-slot="drawer-nav"]')!
    expect(root.getAttribute("data-active-id")).toBe("home")
    fireEvent.click(screen.getByRole("link", { name: /Inbox/ }))
    expect(root.getAttribute("data-active-id")).toBe("inbox")
  })

  describe("living example", () => {
    afterEach(() => {
      vi.useRealTimers()
    })

    it("cycles the active workspace link every 2.6s", () => {
      vi.useFakeTimers()
      const motionSpy = motionEnabled()
      const { container } = render(<Example />)
      motionSpy.mockRestore()
      expect(screen.getByText(/ACTIVE \/ INBOX/)).toBeTruthy()
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getByText(/ACTIVE \/ SETTINGS/)).toBeTruthy()
      expect(
        container.querySelector('[data-slot="drawer-nav"]')?.getAttribute("data-active-id"),
      ).toBe("settings")
    })
  })
})
