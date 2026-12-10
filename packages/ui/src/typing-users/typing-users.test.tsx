import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { TypingUsers } from "./typing-users"
import { typingUsersDotVariants, typingUsersVariants } from "./typing-users.variants"
import Example from "./examples/typing-users"

afterEach(cleanup)

describe("TypingUsers", () => {
  it("names a single typer with singular grammar", () => {
    render(<TypingUsers users={["Miko Tanaka"]} />)
    expect(screen.getByText("Miko Tanaka is typing")).toBeTruthy()
    expect(screen.getByRole("status").getAttribute("data-count")).toBe("1")
  })

  it("joins two typers and summarises three or more", () => {
    const { rerender } = render(<TypingUsers users={["Miko Tanaka", "Keropunk"]} />)
    expect(screen.getByText("Miko Tanaka and Keropunk are typing")).toBeTruthy()
    rerender(<TypingUsers users={["Miko Tanaka", "Keropunk", "Yuki Oni"]} />)
    expect(screen.getByText("3 people are typing")).toBeTruthy()
  })

  it("accepts { name } objects", () => {
    render(<TypingUsers users={[{ name: "Ada Lovelace" }]} />)
    expect(screen.getByText("Ada Lovelace is typing")).toBeTruthy()
  })

  it("renders animated dots only while someone types", () => {
    const { container, rerender } = render(<TypingUsers users={["Miko Tanaka"]} />)
    expect(container.querySelectorAll('[data-slot="typing-users-dot"]')).toHaveLength(3)
    rerender(<TypingUsers users={[]} emptyLabel="No one is typing" />)
    expect(container.querySelectorAll('[data-slot="typing-users-dot"]')).toHaveLength(0)
    expect(screen.getByText("No one is typing")).toBeTruthy()
  })

  it("renders nothing when empty and no emptyLabel is given", () => {
    const { container } = render(<TypingUsers users={[]} />)
    expect(container.querySelector('[data-slot="typing-users"]')).toBeNull()
  })

  it("exposes token-only variants with motion-safe dots", () => {
    expect(typingUsersVariants({ variant: "quiet" })).toContain("text-muted-foreground")
    expect(typingUsersDotVariants({ tone: "brand" })).toContain("bg-brand")
  })
})

describe("TypingUsersExample", () => {
  it("cycles through typers, including nobody", () => {
    render(<Example />)
    expect(screen.getAllByText(/2 typing/).length).toBeGreaterThan(0)
    fireEvent.click(screen.getByRole("button", { name: "Nobody" }))
    expect(screen.getAllByText("No one is typing").length).toBeGreaterThan(0)
    fireEvent.click(screen.getByRole("button", { name: "4 typing" }))
    expect(screen.getByText("4 people are typing")).toBeTruthy()
  })
})
