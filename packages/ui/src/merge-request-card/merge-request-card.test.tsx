import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { MergeRequestCard } from "./merge-request-card"
import { MergeRequestCardExample } from "./examples/merge-request-card"

describe("MergeRequestCard", () => {
  it("renders title, number, author, branches, and checks summary", () => {
    render(
      <MergeRequestCard
        title="Add bundle budget checks to CI"
        number={482}
        authorName="Mina Park"
        sourceBranch="feat/bundle-budget"
        targetBranch="main"
        checksPassed={5}
        checksTotal={6}
        approvalsLabel="2 approvals"
        updatedLabel="2h ago"
      />,
    )
    expect(screen.getByText("Add bundle budget checks to CI")).toBeTruthy()
    expect(screen.getByText("#482")).toBeTruthy()
    expect(screen.getByText("Mina Park")).toBeTruthy()
    expect(screen.getByText("feat/bundle-budget")).toBeTruthy()
    expect(screen.getByText("main")).toBeTruthy()
    expect(screen.getByText(/5\/6 checks/)).toBeTruthy()
    expect(screen.getByText("Open")).toBeTruthy()
  })

  it("exposes a data-slot with the raw status", () => {
    const { container } = render(
      <MergeRequestCard title="Bump icons" authorName="Leo Chen" sourceBranch="chore/icons" targetBranch="main" status="closed" />,
    )
    const root = container.querySelector('[data-slot="merge-request-card"]')
    expect(root?.getAttribute("data-status")).toBe("closed")
  })

  it("switches status from the interactive example", () => {
    render(<MergeRequestCardExample />)
    fireEvent.click(screen.getByRole("button", { name: "Merged" }))
    expect(screen.getByRole("button", { name: "Merged" }).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getAllByText("Merged").length).toBeGreaterThan(0)
  })
})
