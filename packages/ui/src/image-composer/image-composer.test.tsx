import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ImageComposer } from "./image-composer"
import Example from "./examples/image-composer"

describe("ImageComposer", () => {
  it("previews the default image with name and size meta", () => {
    render(<ImageComposer />)
    expect(screen.getByText("hero-banner.png")).toBeTruthy()
    expect(screen.getByText("1.2 MB")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Remove hero-banner.png" })).toBeTruthy()
    expect(document.querySelector(".s02-list-in")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Remove hero-banner.png" }).className).toContain("after:-inset-2.5")
    expect(document.querySelector("[data-image-count]")?.getAttribute("data-image-count")).toBe("1")
  })

  it("adds the next pooled image and removes previews", () => {
    render(<ImageComposer />)
    fireEvent.click(screen.getByRole("button", { name: /Add image/ }))
    expect(screen.getByText("product-shot.jpg")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Remove hero-banner.png" }))
    expect(screen.queryByText("hero-banner.png")).toBeNull()
  })

  it("submits prompt text with attached images", () => {
    const onSubmit = vi.fn()
    render(<ImageComposer onSubmit={onSubmit} />)
    fireEvent.change(screen.getByLabelText("Prompt"), { target: { value: "tighten the crop" } })
    fireEvent.click(screen.getByRole("button", { name: "Send message" }))
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ text: "tighten the crop" }),
    )
    const payload = onSubmit.mock.calls[0][0] as { images: { name: string }[] }
    expect(payload.images.map((i) => i.name)).toEqual(["hero-banner.png"])
  })

  it("living example marks its autoplay state and hands over on interaction", () => {
    render(<Example />)
    const root = document.querySelector("[data-autoplay]") as HTMLElement
    expect(root.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(root)
    expect(root.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
