import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TaskRouter } from "./task-router"
import { taskRouterVariants } from "./task-router.variants"
import Example from "./examples/task-router"

const RULES = [
  { id: "docs", name: "Docs to Archivist", condition: "path ends with .mdx", destination: "Archivist", matched: "128 today" },
  { id: "deploy", name: "Deploys to Builder", condition: "label is deploy", destination: "Builder", enabled: false },
]

describe("TaskRouter", () => {
  it("renders rules with destinations and the enabled count", () => {
    const { container } = render(<TaskRouter rules={RULES} />)
    expect(container.querySelector('[data-slot="task-router"]')).toBeTruthy()
    expect(screen.getByText("Docs to Archivist")).toBeTruthy()
    expect(screen.getByText("Archivist")).toBeTruthy()
    expect(screen.getByLabelText("1 of 2 rules enabled")).toBeTruthy()
    expect(
      screen.getByRole("switch", { name: "Toggle Deploys to Builder routing rule" }).getAttribute("aria-checked"),
    ).toBe("false")
  })

  it("toggles a switch internally when uncontrolled", () => {
    render(<TaskRouter rules={RULES} />)
    const toggle = screen.getByRole("switch", { name: "Toggle Docs to Archivist routing rule" })
    fireEvent.click(toggle)
    expect(toggle.getAttribute("aria-checked")).toBe("false")
    expect(screen.getByLabelText("0 of 2 rules enabled")).toBeTruthy()
  })

  it("reports toggles through onToggleRule when controlled", () => {
    const onToggleRule = vi.fn()
    render(<TaskRouter rules={RULES} onToggleRule={onToggleRule} />)
    fireEvent.click(screen.getByRole("switch", { name: "Toggle Deploys to Builder routing rule" }))
    expect(onToggleRule).toHaveBeenCalledWith("deploy", true, RULES[1])
  })

  it("shows the empty state without rules", () => {
    render(<TaskRouter rules={[]} />)
    expect(screen.getByText(/No routing rules/)).toBeTruthy()
  })

  it("exposes token-only variants", () => {
    expect(taskRouterVariants({ variant: "quiet" })).toContain("border-transparent")
  })
})

describe("TaskRouterExample", () => {
  it("enables a disabled rule from the example", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("switch", { name: "Toggle Deploys to Builder routing rule" }))
    expect(screen.getByText(/Deploys to Builder · on/)).toBeTruthy()
  })
})
