import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { MessageSkeleton } from "./message-skeleton"
import { messageSkeletonVariants } from "./message-skeleton.variants"
import Example from "./examples/message-skeleton"

describe("MessageSkeleton", () => {
  it("renders avatar, bubble lines, and meta blocks", () => {
    const { container } = render(<MessageSkeleton lines={3} />)
    const root = container.querySelector('[data-slot="message-skeleton"]')
    expect(root?.getAttribute("data-lines")).toBe("3")
    // avatar + 3 lines + meta
    expect(container.querySelectorAll('[data-slot="skeleton"]').length).toBe(5)
    expect(screen.getByRole("status", { name: "Loading message" })).toBeTruthy()
  })

  it("hides avatar and meta when asked", () => {
    const { container } = render(<MessageSkeleton lines={2} showAvatar={false} showMeta={false} />)
    expect(container.querySelectorAll('[data-slot="skeleton"]').length).toBe(2)
  })

  it("aligns outgoing placeholders to the end", () => {
    const { container } = render(<MessageSkeleton align="end" />)
    expect(container.querySelector('[data-slot="message-skeleton"]')?.getAttribute("data-align")).toBe("end")
    expect(container.querySelector('[data-slot="message-skeleton"]')?.className).toContain("flex-row-reverse")
  })

  it("variant classes stay token-only", () => {
    const classes = messageSkeletonVariants({ align: "end", size: "lg" })
    expect(classes).toContain("flex-row-reverse")
    expect(classes).not.toContain("font-bold")
  })

  it("example toggles between skeleton and loaded message", () => {
    render(<Example />)
    expect(screen.getByRole("status", { name: "Loading message" })).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Show loaded message" }))
    expect(screen.getByText(/The diff is ready/)).toBeTruthy()
    expect(screen.queryByRole("status", { name: "Loading message" })).toBeNull()
  })
})
