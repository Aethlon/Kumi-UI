import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import Example from "./examples/embed-block"
import { EmbedBlock } from "./embed-block"

afterEach(cleanup)

describe("EmbedBlock", () => {
  it("renders its canonical example with title, host and provider badge", () => {
    render(<Example />)

    expect(
      screen.getByText("Agent run walkthrough — embeds at section scale"),
    ).toBeTruthy()
    expect(screen.getByText("youtube.com")).toBeTruthy()
    expect(screen.getByText("YouTube")).toBeTruthy()
  })

  it("exposes data-slots for the root, frame and caption", () => {
    const { container } = render(<EmbedBlock title="Clip" />)

    expect(container.querySelector('[data-slot="embed-block"]')).toBeTruthy()
    expect(
      container.querySelector('[data-slot="embed-block-frame"]'),
    ).toBeTruthy()
    expect(
      container.querySelector('[data-slot="embed-block-caption"]'),
    ).toBeTruthy()
  })

  it("applies the aspect class to the frame only", () => {
    const { container, rerender } = render(
      <EmbedBlock title="Clip" aspect="4/3" />,
    )
    const frame = container.querySelector('[data-slot="embed-block-frame"]')
    expect(frame?.className).toContain("aspect-[4/3]")

    rerender(<EmbedBlock title="Clip" aspect="21/9" />)
    expect(frame?.className).toContain("aspect-[21/9]")

    rerender(<EmbedBlock title="Clip" />)
    expect(frame?.className).toContain("aspect-video")
  })

  it("toggles play mode from the centre button", () => {
    render(<EmbedBlock title="Clip" />)

    const play = screen.getByRole("button", { name: "Play embed" })
    fireEvent.click(play)

    const pause = screen.getByRole("button", { name: "Pause embed" })
    expect(pause.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText("Playing")).toBeTruthy()

    fireEvent.click(pause)
    expect(screen.getByRole("button", { name: "Play embed" })).toBeTruthy()
  })

  it("fires onPlayingChange when play is pressed", () => {
    const onPlayingChange = vi.fn()
    render(<EmbedBlock title="Clip" onPlayingChange={onPlayingChange} />)

    fireEvent.click(screen.getByRole("button", { name: "Play embed" }))

    expect(onPlayingChange).toHaveBeenCalledWith(true)
  })

  it("fires onOpen from the caption Open button", () => {
    const onOpen = vi.fn()
    render(<EmbedBlock title="Clip" onOpen={onOpen} />)

    fireEvent.click(screen.getByRole("button", { name: "Open Clip" }))

    expect(onOpen).toHaveBeenCalledTimes(1)
  })

  it("renders the Open action as a new-tab link when href is given", () => {
    render(
      <EmbedBlock title="Clip" href="https://example.com/watch/clip" />,
    )

    const link = screen.getByRole("link", { name: "Open Clip" })
    expect(link.getAttribute("href")).toBe("https://example.com/watch/clip")
    expect(link.getAttribute("target")).toBe("_blank")
  })

  it("disables the affordances when disabled", () => {
    render(<EmbedBlock title="Clip" disabled />)

    expect(
      screen.getByRole("button", { name: "Play embed" }),
    ).toHaveProperty("disabled", true)
    expect(screen.getByRole("button", { name: "Open Clip" })).toHaveProperty(
      "disabled",
      true,
    )
  })

  it("changes the frame aspect from the example chips", () => {
    const { container } = render(<Example />)
    const frames = container.querySelectorAll(
      '[data-slot="embed-block-frame"]',
    )
    expect(frames[0]?.className).toContain("aspect-video")

    fireEvent.click(screen.getByRole("button", { name: "21:9" }))

    expect(frames[0]?.className).toContain("aspect-[21/9]")
  })
})
