import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CommentThreadPro } from "./comment-thread-pro"
import { CommentThreadProExample } from "./examples/comment-thread-pro"

describe("CommentThreadPro", () => {
  it("renders nested comments and a total count", () => {
    render(
      <CommentThreadPro
        comments={[
          {
            id: "c1",
            authorName: "Priya Nair",
            body: "Please re-check the retry path.",
            timeLabel: "2h ago",
            children: [{ id: "c2", authorName: "Sam Ortiz", body: "Confirmed fixed." }],
          },
        ]}
      />,
    )
    expect(screen.getByText("Please re-check the retry path.")).toBeTruthy()
    expect(screen.getByText("Confirmed fixed.")).toBeTruthy()
    expect(screen.getByText("2 COMMENTS")).toBeTruthy()
  })

  it("exposes a data-slot and an empty state", () => {
    const { container } = render(<CommentThreadPro comments={[]} />)
    expect(container.querySelector('[data-slot="comment-thread-pro"]')).toBeTruthy()
    expect(screen.getByText(/No comments yet/)).toBeTruthy()
  })

  it("posts a reply from the interactive example", () => {
    render(<CommentThreadProExample />)
    fireEvent.click(screen.getByRole("button", { name: "Reply to Priya Nair" }))
    expect(document.querySelector('[data-slot="comment-reply-composer"]')?.getAttribute("data-open")).toBe("true")
    expect(screen.getByRole("button", { name: "Cancel reply to Priya Nair" }).getAttribute("aria-expanded")).toBe("true")
    const composer = screen.getByLabelText("Reply to Priya Nair")
    fireEvent.change(composer, { target: { value: "Looks good now, thanks!" } })
    fireEvent.click(screen.getByRole("button", { name: "Post reply" }))
    expect(screen.getByRole("button", { name: "Reply to Priya Nair" }).className).toContain("min-h-11")
    expect(screen.getByText("Looks good now, thanks!")).toBeTruthy()
    expect(screen.getByText("4 COMMENTS")).toBeTruthy()
  })
})
