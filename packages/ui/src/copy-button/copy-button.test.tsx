import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { defaultIconPack, IconProvider, type IconPack } from "@kumi/icons"

import { CopyButton } from "./copy-button"
import Example from "./examples/copy-button"

function CustomCopyGlyph() {
  return <span data-testid="custom-copy-icon" />
}

const customPack: IconPack = {
  id: "copy-button-test",
  name: "Copy Button Test Pack",
  icons: { ...defaultIconPack.icons, copy: CustomCopyGlyph },
}

afterEach(() => {
  vi.useRealTimers()
})

describe("copy-button", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Example />)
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

  it("copies, shows the copied state, then resets after its timer", async () => {
    vi.useFakeTimers()
    const onCopy = vi.fn()
    render(<CopyButton text="hello" onCopy={onCopy} />)
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Copy" }))
    })
    expect(onCopy).toHaveBeenCalledTimes(1)
    expect(screen.getByRole("button", { name: "Copied" }).getAttribute("data-copied")).toBe("true")

    act(() => {
      vi.advanceTimersByTime(1600)
    })
    expect(screen.getByRole("button", { name: "Copy" }).getAttribute("data-copied")).toBeNull()
  })

  it("resolves the copy glyph through the active icon pack", () => {
    render(
      <IconProvider pack={customPack}>
        <CopyButton text="hello" />
      </IconProvider>,
    )
    expect(screen.getByTestId("custom-copy-icon")).toBeTruthy()
  })

  it("living example is static under reduced motion and hands over on copy", () => {
    const { container } = render(<Example />)
    const stage = container.firstElementChild as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(screen.getByRole("button", { name: "Copy" }))
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
