import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Carousel } from "./carousel"
import Example from "./examples/carousel"

describe("Carousel", () => {
  it("renders the example with its slides and controls", () => {
    const { container } = render(<Example />)
    const root = container.querySelector('[data-slot="carousel"]') as HTMLElement
    expect(root.getAttribute("aria-roledescription")).toBe("carousel")
    expect(root.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByRole("button", { name: "Previous slide" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Next slide" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Go to slide 2" })).toBeTruthy()
  })

  it("moves to the next slide and hands autoplay over for good", () => {
    const { container } = render(<Example />)
    const root = container.querySelector('[data-slot="carousel"]') as HTMLElement
    const track = container.querySelector('[data-slot="carousel-track"]') as HTMLElement
    expect(track.style.transform).toContain("0%")

    fireEvent.click(screen.getByRole("button", { name: "Next slide" }))
    expect(track.style.transform).toContain("100%")
    expect(root.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByText("Slide 2 of 3")).toBeTruthy()
  })

  it("supports the pause control and arrow keys", () => {
    const { container } = render(<Example />)
    const root = container.querySelector('[data-slot="carousel"]') as HTMLElement
    const track = container.querySelector('[data-slot="carousel-track"]') as HTMLElement

    fireEvent.click(screen.getByRole("button", { name: "Pause autoplay" }))
    expect(root.getAttribute("data-autoplay")).toBe("paused")
    fireEvent.click(screen.getByRole("button", { name: "Play autoplay" }))
    expect(root.getAttribute("data-autoplay")).toBe("static")

    fireEvent.keyDown(root, { key: "ArrowRight" })
    expect(track.style.transform).toContain("100%")
    expect(root.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("keeps every slide in the DOM with only the active one exposed", () => {
    render(
      <Carousel
        slides={[
          <p key="a">Alpha</p>,
          <p key="b">Beta</p>,
        ]}
      />,
    )
    expect(screen.getByText("Alpha").closest('[data-active="true"]')).toBeTruthy()
    expect(screen.getByText("Beta").closest("[aria-hidden]")).toBeTruthy()
  })
})
