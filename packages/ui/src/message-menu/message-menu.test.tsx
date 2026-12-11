import { act, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { MessageMenu } from "./message-menu"
import { messageMenuVariants } from "./message-menu.variants"
import Example from "./examples/message-menu"

describe("MessageMenu", () => {
  it("renders an accessible trigger", () => {
    render(<MessageMenu />)
    const trigger = screen.getByRole("button", { name: "Message actions menu" })
    expect(trigger.getAttribute("aria-haspopup")).toBe("menu")
    expect(trigger.getAttribute("aria-expanded")).toBe("false")
  })

  it("reports expanded state while the menu is open", async () => {
    render(<MessageMenu copyText="Hello" onCopy={() => undefined} />)
    const trigger = screen.getByRole("button", { name: "Message actions menu" })
    fireEvent.click(trigger)
    expect(await screen.findByRole("menuitem", { name: /Copy/ })).toBeTruthy()
    expect(trigger.getAttribute("aria-expanded")).toBe("true")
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

  it("example hands over permanently on first pointer interaction", () => {
    const { container } = render(<Example />)
    const host = container.firstElementChild as HTMLElement
    expect(host.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(host)
    expect(host.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("example pin toggle updates the bubble meta", async () => {
    const { container } = render(<Example />)
    expect(container.textContent).toContain("Pinned")
    fireEvent.click(screen.getByRole("button", { name: "Message actions menu" }))
    fireEvent.click(await screen.findByRole("menuitem", { name: /Unpin/ }))
    await waitFor(() => expect(container.textContent).not.toContain("Pinned"))
  })
})

describe("MessageMenu long press", () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.clearAllMocks()
  })

  it("opens the menu at the threshold and swallows the following click", async () => {
    vi.useFakeTimers()
    const { container } = render(<MessageMenu copyText="Hello" onCopy={() => undefined} />)
    const host = container.querySelector('[data-slot="message-menu"]') as HTMLElement
    fireEvent.pointerDown(host, { clientX: 0, clientY: 0, button: 0 })
    expect(host.getAttribute("data-pressing")).toBe("true")
    act(() => {
      vi.advanceTimersByTime(500)
    })
    vi.useRealTimers()
    expect(await screen.findByRole("menuitem", { name: /Copy/ })).toBeTruthy()
    // The click that follows the held pointer must not toggle the menu shut.
    fireEvent.pointerUp(host)
    fireEvent.click(screen.getByRole("button", { name: "Message actions menu" }))
    expect(screen.queryByRole("menuitem", { name: /Copy/ })).toBeTruthy()
  })

  it("cancels on a 10px move and on Escape", async () => {
    vi.useFakeTimers()
    const { container } = render(<MessageMenu copyText="Hello" onCopy={() => undefined} />)
    const host = container.querySelector('[data-slot="message-menu"]') as HTMLElement

    fireEvent.pointerDown(host, { clientX: 0, clientY: 0, button: 0 })
    fireEvent.pointerMove(host, { clientX: 10, clientY: 0 })
    expect(host.getAttribute("data-pressing")).toBeNull()
    act(() => {
      vi.advanceTimersByTime(1000)
    })

    fireEvent.pointerDown(host, { clientX: 0, clientY: 0, button: 0 })
    fireEvent.keyDown(host, { key: "Escape" })
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    vi.useRealTimers()
    expect(screen.queryByRole("menuitem")).toBeNull()
  })

  it("trigger carries press polish and a 44px touch target", () => {
    render(<MessageMenu />)
    const trigger = screen.getByRole("button", { name: "Message actions menu" })
    expect(trigger.className).toContain("active:scale-[0.98]")
    expect(trigger.className).toContain("min-h-11")
  })
})
