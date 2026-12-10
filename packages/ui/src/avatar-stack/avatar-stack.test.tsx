import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AvatarStack } from "./avatar-stack"
import { avatarStackFallbackVariants } from "./avatar-stack.variants"
import Example from "./examples/avatar-stack"

const PEOPLE = [
  { name: "Miko Tanaka", initials: "MT", tone: "sky" as const },
  { name: "Grace Hopper", initials: "GH", tone: "emerald" as const },
  { name: "Ada Lovelace", initials: "AL", tone: "violet" as const },
  { name: "Alan Turing", initials: "AT", tone: "amber" as const },
]

describe("AvatarStack", () => {
  it("renders people overlapped with a +N count chip", () => {
    const { container } = render(
      <AvatarStack people={PEOPLE} max={2} label="Members" />,
    )
    expect(container.querySelector('[data-slot="avatar-stack"]')?.getAttribute("aria-label")).toBe("Members")
    // Each person is stamped avatar-stack-item (overriding the Avatar slot)
    expect(container.querySelectorAll('[data-slot="avatar-stack-item"]')).toHaveLength(2)
    const count = container.querySelector('[data-slot="avatar-stack-overflow"]')
    expect(count?.textContent).toContain("+2")
    expect(screen.getByText("MT")).toBeTruthy()
  })

  it("uses an explicit overflowCount for preview lists", () => {
    const { container } = render(
      <AvatarStack people={PEOPLE.slice(0, 2)} overflowCount={9} />,
    )
    const count = container.querySelector('[data-slot="avatar-stack-overflow"]')
    expect(count?.textContent).toContain("+9")
  })

  it("renders nothing for empty people", () => {
    const { container } = render(<AvatarStack people={[]} />)
    expect(container.querySelector('[data-slot="avatar-stack"]')).toBeNull()
  })

  it("exposes token-only fallback tones", () => {
    expect(avatarStackFallbackVariants({ tone: "emerald" })).toContain("bg-rx-emerald/15")
    expect(avatarStackFallbackVariants({})).toContain("bg-muted")
  })
})

describe("AvatarStackExample", () => {
  it("changes the visible count and size", () => {
    render(<Example />)
    expect(screen.getByText(/Showing 3 of 6/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Show 2" }))
    expect(screen.getByText(/Showing 2 of 6/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "lg" }))
    expect(screen.getByText(/size lg/)).toBeTruthy()
  })
})
