import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Callout } from "./callout"
import Example from "./examples/callout"

afterEach(() => {
  vi.useRealTimers()
})

describe("Callout", () => {
  it("renders the tone icon, title and body copy", () => {
    const { container } = render(
      <Callout variant="warning" title="Certificate expires soon">
        Renew it before Friday.
      </Callout>,
    )
    expect(container.querySelector('[data-slot="callout-icon"]')).toBeTruthy()
    expect(screen.getByText("Certificate expires soon")).toBeTruthy()
    expect(screen.getByText("Renew it before Friday.")).toBeTruthy()
  })

  it("suppresses the glyph when icon is null", () => {
    const { container } = render(
      <Callout variant="info" icon={null}>
        No glyph here.
      </Callout>,
    )
    expect(container.querySelector('[data-slot="callout-icon"]')).toBeNull()
  })

  it("stages the dismissal: data-closed first, unmount after the exit tween", () => {
    vi.useFakeTimers()
    const onDismiss = vi.fn()
    const { container } = render(
      <Callout dismissible onDismiss={onDismiss} title="Staged exit">
        Still here while leaving.
      </Callout>,
    )
    const callout = container.querySelector('[data-slot="callout"]') as HTMLElement
    expect(callout.hasAttribute("data-open")).toBe(true)
    expect(callout.className).toContain("data-open:s02-pop-in")

    fireEvent.click(screen.getByRole("button", { name: "Dismiss callout" }))
    expect(onDismiss).toHaveBeenCalledTimes(1)
    expect(callout.hasAttribute("data-closed")).toBe(true)
    expect(callout.className).toContain("data-closed:s02-pop-out")
    expect(screen.getByText("Staged exit")).toBeTruthy()

    act(() => {
      vi.advanceTimersByTime(200)
    })
    expect(container.querySelector('[data-slot="callout"]')).toBeNull()
  })

  it("living example is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.firstElementChild as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("dismisses from the example and restores it", () => {
    render(<Example />)
    expect(screen.getByText("Indexing is incremental")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Dismiss callout" }))
    expect(screen.getByText("Callout dismissed")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Restore" }))
    expect(screen.getByText("Indexing is incremental")).toBeTruthy()
  })
})
