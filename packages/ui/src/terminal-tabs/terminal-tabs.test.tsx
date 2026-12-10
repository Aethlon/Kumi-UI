import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TerminalTabs } from "./terminal-tabs"
import { terminalTabsVariants } from "./terminal-tabs.variants"
import Example from "./examples/terminal-tabs"

const TABS = [
  { id: "dev", label: "dev", status: "running" as const },
  { id: "build", label: "build", meta: ":3001" },
]

describe("TerminalTabs", () => {
  it("selects a tab and reports the change", () => {
    const onTabChange = vi.fn()
    render(<TerminalTabs tabs={TABS} activeId="dev" onTabChange={onTabChange} />)
    fireEvent.click(screen.getByRole("tab", { name: /build/ }))
    expect(onTabChange).toHaveBeenCalledWith("build")
  })

  it("closes without selecting, and moves selection with arrow keys", () => {
    const onClose = vi.fn()
    const onTabChange = vi.fn()
    const { container } = render(
      <TerminalTabs tabs={TABS} activeId="dev" onTabChange={onTabChange} onClose={onClose} />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Close build" }))
    expect(onClose).toHaveBeenCalledWith("build")
    expect(onTabChange).not.toHaveBeenCalled()
    const list = container.querySelector('[data-slot="terminal-tabs"]') as HTMLElement
    fireEvent.keyDown(list, { key: "ArrowRight" })
    expect(onTabChange).toHaveBeenCalledWith("build")
  })

  it("exposes token-only variants", () => {
    expect(terminalTabsVariants({ variant: "default" })).toContain("border-border/35")
    expect(terminalTabsVariants({ variant: "flush" })).toContain("border-b")
  })
})

describe("TerminalTabsExample", () => {
  it("adds and closes sessions", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Add terminal" }))
    expect(screen.getByRole("tab", { name: /shell-2/ })).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Close shell-2" }))
    expect(screen.queryByRole("tab", { name: /shell-2/ })).toBeNull()
  })
})
