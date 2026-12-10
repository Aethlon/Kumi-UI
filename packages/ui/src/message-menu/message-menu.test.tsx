import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { MessageMenu } from "./message-menu"
import { messageMenuVariants } from "./message-menu.variants"
import Example from "./examples/message-menu"

describe("MessageMenu", () => {
  it("renders an accessible trigger", () => {
    render(<MessageMenu />)
    const trigger = screen.getByRole("button", { name: "Message actions menu" })
    expect(trigger.getAttribute("aria-haspopup")).toBe("menu")
  })

  it("opens the default action set and fires copy", async () => {
    const onCopy = vi.fn()
    render(<MessageMenu copyText="Hello" onCopy={onCopy} onPin={() => undefined} />)
    fireEvent.click(screen.getByRole("button", { name: "Message actions menu" }))
    const copyItem = await screen.findByRole("menuitem", { name: /Copy/ })
    expect(screen.getByRole("menuitem", { name: /Pin/ })).toBeTruthy()
    fireEvent.click(copyItem)
    await waitFor(() => expect(onCopy).toHaveBeenCalledTimes(1))
  })

  it("shows only the items with handlers when handlers are provided", async () => {
    const onDelete = vi.fn()
    render(<MessageMenu onDelete={onDelete} />)
    fireEvent.click(screen.getByRole("button", { name: "Message actions menu" }))
    expect(await screen.findByRole("menuitem", { name: /Delete/ })).toBeTruthy()
    expect(screen.queryByRole("menuitem", { name: /Copy/ })).toBeNull()
    expect(screen.queryByRole("menuitem", { name: /Reply/ })).toBeNull()
  })

  it("labels the pin item from the pinned state", async () => {
    render(<MessageMenu pinned onPin={() => undefined} />)
    fireEvent.click(screen.getByRole("button", { name: "Message actions menu" }))
    expect(await screen.findByRole("menuitem", { name: /Unpin/ })).toBeTruthy()
  })

  it("variant classes stay minimal and token-only", () => {
    const classes = messageMenuVariants({ variant: "quiet", size: "sm" })
    expect(classes).toContain("inline-flex")
    expect(classes).not.toContain("font-bold")
  })

  it("example pin toggle updates the bubble meta", async () => {
    const { container } = render(<Example />)
    expect(container.textContent).toContain("Pinned")
    fireEvent.click(screen.getByRole("button", { name: "Message actions menu" }))
    fireEvent.click(await screen.findByRole("menuitem", { name: /Unpin/ }))
    await waitFor(() => expect(container.textContent).not.toContain("Pinned"))
  })
})
