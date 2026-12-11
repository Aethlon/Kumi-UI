/* Smoke test over the canonical example plus interaction assertions on the
   staged status disclosure and pending reply state (never timing). */
import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CommentThread } from "./comment-thread"
import Example from "./examples/comment-thread"

const Story = () => <Example />

const MESSAGES = [
  {
    id: "c1",
    author: "maya.chen",
    createdAt: "09:41",
    text: "The headline wraps at 375px.",
    status: "OPEN · NEEDS COPY PASS",
  },
]

describe("comment-thread", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })

  it("stages the status detail open and closed with grid rows", () => {
    const { container } = render(<CommentThread messages={MESSAGES} currentUser="maya.chen" />)
    const toggle = screen.getByRole("button", { name: /OPEN/ })
    const region = container.querySelector('[data-slot="comment-thread-status"]')

    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    expect(region?.getAttribute("data-open")).toBeNull()
    expect(region?.className).toContain("grid-rows-[0fr]")

    fireEvent.click(toggle)
    expect(toggle.getAttribute("aria-expanded")).toBe("true")
    expect(region?.getAttribute("data-open")).toBe("true")
    expect(region?.className).toContain("grid-rows-[1fr]")
    expect(region?.className).toContain("transition-[grid-template-rows,opacity]")

    fireEvent.click(toggle)
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    expect(region?.className).toContain("grid-rows-[0fr]")
  })

  it("shows the thinking state while a reply is pending and clears it after", async () => {
    let resolveReply: (() => void) | undefined
    const onReply = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveReply = resolve
        }),
    )
    render(<CommentThread messages={MESSAGES} currentUser="maya.chen" onReply={onReply} />)

    const input = screen.getByLabelText("Reply to comment")
    fireEvent.change(input, { target: { value: "Shortened the subhead." } })
    fireEvent.keyDown(input, { key: "Enter" })

    expect(screen.getByText("THINKING")).toBeTruthy()
    expect((input as HTMLInputElement).disabled).toBe(true)

    resolveReply?.()
    await waitFor(() => expect(screen.queryByText("THINKING")).toBeNull())
    expect(onReply).toHaveBeenCalledWith("Shortened the subhead.")
  })

  it("marks the current user's messages with a printed YOU tag", () => {
    render(<CommentThread messages={MESSAGES} currentUser="maya.chen" />)
    expect(screen.getByText("YOU")).toBeTruthy()
  })
})
