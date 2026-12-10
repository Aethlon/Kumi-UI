import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { RepoPanel } from "./repo-panel"
import { repoPanelVariants } from "./repo-panel.variants"
import Example from "./examples/repo-panel"

const BRANCHES = [
  { name: "main", commits: 1482 },
  { name: "run/A101", commits: 14 },
]

describe("RepoPanel", () => {
  it("renders owner/name, visibility, counts and branches", () => {
    render(
      <RepoPanel owner="Aethlon" name="Kumi-UI" branches={BRANCHES} filesCount={974} commits={1482} language="TypeScript" visibility="public" updatedAt="2h ago" />,
    )
    expect(screen.getByText("Kumi-UI")).toBeTruthy()
    expect(screen.getByText("public")).toBeTruthy()
    expect(screen.getByText("974")).toBeTruthy()
    expect(screen.getByText("1482 commits")).toBeTruthy()
    expect(screen.getByText(/UPDATED 2H AGO/)).toBeTruthy()
  })

  it("selects a branch and fires onBranchChange", () => {
    const onBranchChange = vi.fn()
    render(<RepoPanel name="Kumi-UI" branches={BRANCHES} onBranchChange={onBranchChange} />)
    fireEvent.click(screen.getByRole("button", { name: /run\/A101/ }))
    expect(onBranchChange).toHaveBeenCalledWith("run/A101")
    expect(screen.getByRole("button", { name: /run\/A101/ }).getAttribute("aria-pressed")).toBe("true")
  })

  it("fires onOpen from the header action", () => {
    const onOpen = vi.fn()
    render(<RepoPanel name="Kumi-UI" branches={BRANCHES} onOpen={onOpen} />)
    fireEvent.click(screen.getByRole("button", { name: /Open/ }))
    expect(onOpen).toHaveBeenCalledTimes(1)
  })

  it("defaults visibility to private and hides branch list when empty", () => {
    render(<RepoPanel name="Kumi-UI" />)
    expect(screen.getByText("private")).toBeTruthy()
    expect(screen.queryByText(/Branches/)).toBeNull()
  })

  it("supports the quiet variant", () => {
    expect(repoPanelVariants({ variant: "quiet" })).toContain("bg-transparent")
  })

  it("example tracks the selected branch", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /feat\/delegate-picker/ }))
    expect(screen.getByText(/BRANCH \/ FEAT\/DELEGATE-PICKER/)).toBeTruthy()
  })

  it("staggers branches, keeps touch-sized rows and re-enters the branch readout", () => {
    const { container } = render(<RepoPanel name="Kumi-UI" branches={BRANCHES} />)
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    const row = screen.getByRole("button", { name: /main/ })
    expect(row.className).toContain("min-h-11")
    expect(row.className).toContain("active:scale-[0.995]")
    expect(
      container.querySelector("span[class*='[animation:s02-item-in']"),
    ).toBeTruthy()
  })
})
