import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { MessageToolbar } from "./message-toolbar"
import { messageToolbarVariants } from "./message-toolbar.variants"
import Example from "./examples/message-toolbar"

describe("MessageToolbar", () => {
  it("renders the label and only the actions with handlers", () => {
    render(<MessageToolbar label="NOTE-12" onReply={() => undefined} onCopy={() => undefined} />)
    expect(screen.getByText("NOTE-12")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Reply" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Copy" })).toBeTruthy()
    expect(screen.queryByRole("button", { name: "React" })).toBeNull()
    expect(screen.queryByRole("button", { name: "Forward" })).toBeNull()
  })

  it("fires reply, react, and forward callbacks", () => {
    const onReply = vi.fn()
    const onReact = vi.fn()
    const onForward = vi.fn()
    render(<MessageToolbar onReply={onReply} onReact={onReact} onForward={onForward} />)
    fireEvent.click(screen.getByRole("button", { name: "Reply" }))
    fireEvent.click(screen.getByRole("button", { name: "React" }))
    fireEvent.click(screen.getByRole("button", { name: "Forward" }))
    expect(onReply).toHaveBeenCalledTimes(1)
    expect(onReact).toHaveBeenCalledTimes(1)
    expect(onForward).toHaveBeenCalledTimes(1)
  })

  it("copy reports and confirms briefly", async () => {
    const onCopy = vi.fn()
    render(<MessageToolbar copyText="Hello" onCopy={onCopy} />)
    fireEvent.click(screen.getByRole("button", { name: "Copy" }))
    await waitFor(() => expect(onCopy).toHaveBeenCalledTimes(1))
    await waitFor(() => expect(screen.getByRole("button", { name: "Copied" })).toBeTruthy())
  })

  it("renders children as trailing actions", () => {
    render(
      <MessageToolbar>
        <span>Extra</span>
      </MessageToolbar>
    )
    expect(screen.getByText("Extra")).toBeTruthy()
  })

  it("variant classes attach with rounded-b corners and a /35 hairline", () => {
    const classes = messageToolbarVariants({ size: "sm" })
    expect(classes).toContain("rounded-b-2xl")
    expect(classes).toContain("border-border/35")
    expect(classes).not.toContain("font-bold")
  })

  it("example reports the last toolbar action", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "React" }))
    expect(screen.getByText(/React opened for the run note/)).toBeTruthy()
  })
})
