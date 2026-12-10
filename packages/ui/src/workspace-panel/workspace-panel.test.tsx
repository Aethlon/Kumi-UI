import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { WorkspacePanel } from "./workspace-panel"
import type { WorkspacePanelMember } from "./workspace-panel.types"
import { workspacePanelVariants } from "./workspace-panel.variants"
import Example from "./examples/workspace-panel"

const MEMBERS: WorkspacePanelMember[] = [
  { id: "jenit", name: "Jenit Patel", role: "Owner" },
  { id: "atlas", name: "Atlas", role: "Indexer" },
]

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
    const many = Array.from({ length: 7 }, (_, i) => ({ id: `m${i}`, name: `Member ${i + 1}`, role: "Contributor" }))
    render(<WorkspacePanel name="Aethlon" members={many} />)
    expect(screen.getByText("+2 MORE")).toBeTruthy()
  })

  it("supports the quiet variant", () => {
    expect(workspacePanelVariants({ variant: "quiet" })).toContain("bg-transparent")
  })

  it("example invites a member", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Invite/ }))
    expect(screen.getByText(/MEMBERS \/ 4/)).toBeTruthy()
  })
})
