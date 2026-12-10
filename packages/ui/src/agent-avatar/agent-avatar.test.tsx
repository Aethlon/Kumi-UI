import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { AgentAvatar } from "./agent-avatar"
import { agentAvatarFallbackVariants, agentAvatarVariants } from "./agent-avatar.variants"
import Example from "./examples/agent-avatar"

afterEach(cleanup)

describe("AgentAvatar", () => {
  it("renders tonal initials with an accessible name and status", () => {
    const { container } = render(<AgentAvatar name="Atlas Prime" status="running" />)
    expect(screen.getByText("AP")).toBeTruthy()
    const root = container.querySelector('[data-slot="agent-avatar"]')
    expect(root?.getAttribute("aria-label")).toBe("Atlas Prime, Running")
    expect(root?.getAttribute("data-status")).toBe("running")
  })

  it("renders the sigil face when requested", () => {
    const { container } = render(<AgentAvatar name="Atlas" sigil status="online" />)
    expect(container.querySelector('[data-slot="agent-mark"]')).toBeTruthy()
    expect(screen.queryByText("A")).toBeNull()
  })

  it("can hide the status dot", () => {
    const { container } = render(<AgentAvatar name="Atlas" status="running" showStatus={false} />)
    expect(container.querySelector("[aria-hidden]")).toBeNull()
  })

  it("exposes token-only variants", () => {
    expect(agentAvatarVariants({ size: "lg" })).toContain("size-11")
    expect(agentAvatarFallbackVariants({ tone: "emerald" })).toContain("bg-rx-emerald/15")
  })
})

describe("AgentAvatarExample", () => {
  it("cycles status and toggles the sigil face", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Cycle status" }))
    expect(screen.getByText(/online/)).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="agent-mark"]').length).toBeGreaterThan(0)
    fireEvent.click(screen.getByRole("button", { name: "Sigil" }))
    expect(container.querySelectorAll('[data-slot="agent-mark"]')).toHaveLength(0)
    expect(container.querySelector('[data-slot="avatar-fallback"]')?.textContent).toBe("A")
  })
})
