import { fireEvent, render, screen } from "@testing-library/react"
import { beforeEach, describe, expect, it } from "vitest"

import { defaultIconPack, IconProvider, type IconPack } from "@kumi/icons"
import { ThemeProvider } from "@kumi/ui/theme"

import Example from "./examples/theme-toggle"

function CustomMoonGlyph() {
  return <span data-testid="custom-moon-icon" />
}

const customPack: IconPack = {
  id: "theme-toggle-test",
  name: "Theme Toggle Test Pack",
  icons: { ...defaultIconPack.icons, moon: CustomMoonGlyph },
}

const Story = () => (
  <ThemeProvider>
    <Example />
  </ThemeProvider>
)

beforeEach(() => {
  window.localStorage.clear()
})

describe("theme-toggle", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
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

  it("swaps theme, icon state and accessible label on press", () => {
    render(<Story />)
    const toggles = screen.getAllByRole("button", { name: /Toggle theme/ })
    expect(toggles[0].getAttribute("data-theme")).toBe("dark")
    expect(toggles[0].getAttribute("aria-label")).toBe("Toggle theme (Dark)")

    fireEvent.click(toggles[0])

    expect(toggles[0].getAttribute("data-theme")).toBe("light")
    expect(toggles[0].getAttribute("aria-label")).toBe("Toggle theme (Light)")
    expect(document.documentElement.dataset.theme).toBe("light")
    expect(document.documentElement.classList.contains("light")).toBe(true)
  })

  it("resolves the moon glyph through the active icon pack", () => {
    render(
      <IconProvider pack={customPack}>
        <Story />
      </IconProvider>,
    )
    expect(screen.getAllByTestId("custom-moon-icon").length).toBeGreaterThan(0)
  })

  it("keeps the icon swap instant under reduced motion", () => {
    render(<Story />)
    const toggle = screen.getAllByRole("button", { name: /Toggle theme/ })[0]
    // tests/setup.ts reports prefers-reduced-motion: reduce.
    expect(toggle.getAttribute("data-motion")).toBe("instant")
    expect(toggle.className).toContain("max-sm:min-h-11")
  })

  it("parks the living loop under reduced motion", () => {
    const { container } = render(<Story />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
  })
})
