import { fireEvent, render, screen, within } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { WorkspacePanel } from "./workspace-panel"
import type { WorkspacePanelMember } from "./workspace-panel.types"
import { workspacePanelVariants } from "./workspace-panel.variants"
import Example from "./examples/workspace-panel"

const MEMBERS: WorkspacePanelMember[] = [
  { id: "jenit", name: "Jenit Patel", role: "Owner" },
  { id: "atlas", name: "Atlas", role: "Indexer" },
]

const MANY: WorkspacePanelMember[] = Array.from({ length: 7 }, (_, i) => ({
  id: `m${i}`,
  name: `Member ${i + 1}`,
  role: "Contributor",
}))

describe("WorkspacePanel", () => {
  it("renders name, plan, telemetry and members with initials", () => {
    render(<WorkspacePanel name="Aethlon" slug="aethlon/core" plan="Team" members={MEMBERS} projects={12} storageUsed="4.2 GiB" storageTotal="of 25 GiB" />)
    expect(screen.getByText("Aethlon")).toBeTruthy()
    expect(screen.getByText("aethlon/core")).toBeTruthy()
    expect(screen.getByText("Team")).toBeTruthy()
    expect(screen.getByText("Jenit Patel")).toBeTruthy()
    // Initials render in both the avatar group and the roster row.
    expect(screen.getAllByText("JP").length).toBeGreaterThanOrEqual(2)
    expect(screen.getByText(/12/)).toBeTruthy()
  })

  it("fires onInvite and onOpenMember", () => {
    const onInvite = vi.fn()
    const onOpenMember = vi.fn()
    render(<WorkspacePanel name="Aethlon" members={MEMBERS} onInvite={onInvite} onOpenMember={onOpenMember} />)
    fireEvent.click(screen.getByRole("button", { name: /Invite/ }))
    fireEvent.click(screen.getByRole("button", { name: "Open Jenit Patel" }))
    expect(onInvite).toHaveBeenCalledTimes(1)
    expect(onOpenMember).toHaveBeenCalledWith(expect.objectContaining({ id: "jenit" }))
  })

  it("shows an empty-members note", () => {
    render(<WorkspacePanel name="Aethlon" />)
    expect(screen.getByText(/No members yet/)).toBeTruthy()
  })

  it("collapses extra members into an overflow count", () => {
    render(<WorkspacePanel name="Aethlon" members={MANY} />)
    expect(screen.getByText("+2 MORE")).toBeTruthy()
  })

  it("reveals extra members inline and folds them away again", () => {
    render(<WorkspacePanel name="Aethlon" members={MANY} />)
    const toggle = screen.getByRole("button", { name: "+2 MORE" })
    const reveal = document.getElementById(toggle.getAttribute("aria-controls") ?? "")
    expect(reveal).not.toBeNull()
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    // Closed: the grid row is collapsed, inert, and out of the a11y tree.
    expect(reveal?.className).toContain("[grid-template-rows:0fr]")
    expect(reveal?.className).toContain("transition-[grid-template-rows,opacity]")
    expect(reveal?.hasAttribute("inert")).toBe(true)
    expect(within(reveal as HTMLElement).queryByRole("list", { name: "More workspace members" })).toBeNull()

    fireEvent.click(toggle)
    expect(toggle.getAttribute("aria-expanded")).toBe("true")
    expect(reveal?.className).toContain("[grid-template-rows:1fr]")
    expect(reveal?.hasAttribute("inert")).toBe(false)
    expect(within(reveal as HTMLElement).getByRole("list", { name: "More workspace members" })).toBeTruthy()
    expect(screen.getByText("SHOW LESS")).toBeTruthy()

    fireEvent.click(toggle)
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    expect(reveal?.className).toContain("[grid-template-rows:0fr]")
  })

  it("sizes member rows and invite for touch with press feedback", () => {
    render(<WorkspacePanel name="Aethlon" members={MEMBERS} onInvite={vi.fn()} onOpenMember={vi.fn()} />)
    const row = screen.getByRole("button", { name: "Open Jenit Patel" })
    expect(row.className).toContain("min-h-11")
    expect(row.className).toContain("active:scale-[0.99]")
    expect(row.className).toContain("focus-visible:ring-3")
    expect(row.className).toContain("motion-reduce:transition-none")
    expect(screen.getByRole("button", { name: /Invite/ }).className).toContain("min-h-11")
  })

  it("disables member rows when no open handler is given", () => {
    render(<WorkspacePanel name="Aethlon" members={MEMBERS} />)
    const row = screen.getByText("Jenit Patel").closest("button")
    expect(row?.disabled).toBe(true)
  })

  it("tracks member counts as animated metrics", () => {
    const { container, rerender } = render(<WorkspacePanel name="Aethlon" members={MEMBERS} />)
    const values = () =>
      Array.from(container.querySelectorAll('[data-slot="workspace-panel-count"]')).map(
        (node) => node.getAttribute("data-value"),
      )
    expect(values()).toContain("2")
    rerender(<WorkspacePanel name="Aethlon" members={[...MEMBERS, { id: "third", name: "Third", role: "Guest" }]} />)
    expect(values()).toContain("3")
  })

  it("fills the storage meter from used and total strings", () => {
    render(<WorkspacePanel name="Aethlon" storageUsed="4.2 GiB" storageTotal="of 25 GiB" />)
    const meter = screen.getByRole("meter", { name: "Storage used" })
    expect(meter.getAttribute("aria-valuenow")).toBe("17")
    expect(meter.getAttribute("aria-valuetext")).toContain("4.2 GiB of 25 GiB")
    const fill = meter.querySelector('[data-slot="workspace-panel-storage-fill"]')
    expect(fill?.getAttribute("style")).toContain("width: 17%")
    // Mount growth via @starting-style, width tween on change, instant end state under reduced motion.
    expect(fill?.className).toContain("starting:w-0")
    expect(fill?.className).toContain("transition-[width]")
    expect(fill?.className).toContain("motion-reduce:transition-none")
  })

  it("stages telemetry entrance once on mount", () => {
    const { container } = render(<WorkspacePanel name="Aethlon" members={MEMBERS} />)
    const strip = container.querySelector('[data-slot="agent-telemetry-strip"]')
    expect(strip?.className).toContain("s02-list-in")
    expect(strip?.className).toContain("motion-reduce:[&>*]:animate-none")
  })

  it("supports the quiet variant", () => {
    expect(workspacePanelVariants({ variant: "quiet" })).toContain("bg-transparent")
  })

  it("example invites a member, opens one and cycles storage", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Invite/ }))
    expect(screen.getByText(/MEMBERS \/ 7/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Open Jenit Patel" }))
    expect(screen.getByText(/OPENED \/ JENIT PATEL/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Cycle storage" }))
    expect(screen.getByText(/STORAGE \/ 8.4 GIB/)).toBeTruthy()
  })
})
