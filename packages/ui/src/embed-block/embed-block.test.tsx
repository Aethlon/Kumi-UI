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

  it("renders the example in the autoplay state and hands over on play", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    const frames = container.querySelectorAll('[data-slot="embed-block-frame"]')
    expect(frames[0]?.className).toContain("aspect-video")

    fireEvent.click(screen.getAllByRole("button", { name: "Play embed" })[0])

    expect(screen.getAllByRole("button", { name: "Pause embed" }).length).toBeGreaterThan(0)
    expect(screen.getByText("PLAYING")).toBeTruthy()
    expect(container.querySelector('[data-autoplay="handed-over"]')).toBeTruthy()
  })

  it("keeps the caption Open action at 44px on coarse pointers", () => {
    render(<EmbedBlock title="Clip" onOpen={() => undefined} />)
    expect(screen.getByRole("button", { name: "Open Clip" }).className).toContain(
      "pointer-coarse:min-h-11",
    )
  })

  it("stages the playing label swap", () => {
    const { container } = render(<EmbedBlock title="Clip" />)
    fireEvent.click(screen.getByRole("button", { name: "Play embed" }))
    const label = container.querySelector(".s02-reveal") as HTMLElement
    expect(label?.style.animationDuration).toBe("200ms")
    expect(screen.getByText("Playing")).toBeTruthy()
  })
})
